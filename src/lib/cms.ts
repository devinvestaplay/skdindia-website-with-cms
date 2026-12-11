/**
 * Custom CMS client — the SKD India CMS backend (Node.js + Express + MySQL,
 * see cms/CMS-SETUP.md).
 *
 * Set CMS_API_URL to the backend's base URL (e.g. http://localhost:4000 for
 * local runs, or the deployed backend URL) and the site reads its published
 * content from GET /api/content at build time by default. Standalone
 * deployments can set CMS_RUNTIME_CONTENT=1 to load it per request.
 *
 * Rules (same as the old Sanity layer):
 *   CMS_API_URL unset  → local data in src/data/, no network call
 *   fetch fails         → local data (a CMS outage never breaks the site)
 *   fetch returns empty → local data for companies/projects/collaborations/
 *                          leadership; delivered/written/video have no local
 *                          data by design, so an empty result means "none".
 *
 * No CMS URL is ever hardcoded here.
 */

import { connection } from 'next/server';
import { cache } from 'react';
import type { Company } from '@/data/companies';
import type { Project } from '@/data/projects';
import type { WrittenTestimonial, VideoTestimonial } from '@/data/testimonials';
import type { Collaboration } from '@/data/collaborations';
import type { Leader, Director } from '@/data/leadership';

export type CmsContent = {
  companies: Company[];
  projects: Project[];
  deliveredProjects: Project[];
  writtenTestimonials: WrittenTestimonial[];
  videoTestimonials: VideoTestimonial[];
  collaborations: Collaboration[];
  leaders: Leader[];
  chairman: Leader | null;
  directors: Director[];
};

type Raw = Record<string, unknown>;

function str(v: unknown, fallback = ''): string {
  return typeof v === 'string' ? v : v === null || v === undefined ? fallback : String(v);
}

function arr(v: unknown): unknown[] {
  return Array.isArray(v) ? v : [];
}

function mapCompany(r: Raw): Company {
  return {
    id: str(r.slug || r.id),
    name: str(r.name),
    legalName: str(r.legalName),
    tagline: str(r.tagline),
    description: str(r.description),
    focus: arr(r.focus).map((x) => String(x)),
    website: str(r.websiteUrl),
    websiteLabel: str(r.websiteLabel),
    websiteVerified: Boolean(r.websiteVerified),
    image: str(r.imageUrl),
    imagePosition: str(r.imagePosition) || undefined,
    imageCaption: str(r.imageCaption),
    cta: str(r.cta),
  };
}

function mapProject(r: Raw): Project {
  return {
    id: str(r.slug || r.id),
    title: str(r.title),
    companyId: (str(r.companyId, 'group') as Project['companyId']) || 'group',
    companyLabel: str(r.companyLabel, 'SKD Group'),
    location: str(r.location),
    status: (str(r.status, 'ongoing') as Project['status']) || 'ongoing',
    statusLabel: str(r.statusLabel),
    description: str(r.description),
    image: str(r.imageUrl),
    imagePosition: str(r.imagePosition) || undefined,
    imageCaption: str(r.imageCaption),
    href: str(r.href, '/projects'),
    external: Boolean(r.external),
    featured: Boolean(r.featured),
    real: Boolean(r.real),
    demoNote: str(r.demoNote) || undefined,
    facts: arr(r.facts).map((f) => {
      const o = (f || {}) as Raw;
      return { label: str(o.label), value: str(o.value) };
    }),
    approvals: str(r.approvals) || undefined,
    amenities: arr(r.amenities).map((x) => String(x)),
  };
}

function mapWritten(r: Raw): WrittenTestimonial {
  return {
    id: String(r.id ?? ''),
    quote: str(r.quote),
    name: str(r.customerName || r.name),
    project: str(r.project),
    companyId: (str(r.companyId, 'skd-empire') as WrittenTestimonial['companyId']) || 'skd-empire',
    image: str(r.imageUrl) || undefined,
    permission: Boolean(r.permission),
    real: true,
  };
}

function mapVideo(r: Raw): VideoTestimonial {
  return {
    id: String(r.id ?? ''),
    youtubeUrl: str(r.youtubeUrl),
    title: str(r.title),
    customerName: str(r.customerName || r.name),
    project: str(r.project),
    real: true,
  };
}

function mapCollaboration(r: Raw): Collaboration {
  return {
    id: str(r.slug || r.id),
    name: str(r.name),
    logo: str(r.logoUrl) || undefined,
    wordmark: Boolean(r.wordmark),
    verified: Boolean(r.verified),
    approved: Boolean(r.approved),
    note: str(r.note) || undefined,
  };
}

function mapLeader(r: Raw): Leader {
  return {
    id: str(r.slug || r.id),
    name: str(r.name),
    designation: str(r.designation),
    photo: str(r.photo),
    quote: str(r.quote),
    quoteNote: str(r.quoteNote),
    bio: str(r.bio),
    areasOfWork: arr(r.areasOfWork).map((x) => String(x)),
  };
}

function mapDirector(r: Raw): Director {
  return {
    id: str(r.slug || r.id),
    name: str(r.name),
    designation: str(r.designation),
    photo: str(r.photo),
    note: str(r.quoteNote || r.note),
    // The CMS stores the biography as one TEXT field (paragraphs separated
    // by a blank line); the site's Director type wants one entry per paragraph.
    bio: str(r.bio)
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean),
  };
}

const apiUrl = (process.env.CMS_API_URL || '').replace(/\/$/, '');

export const isCmsConfigured = Boolean(apiUrl);

let contentPromise: Promise<CmsContent | null> | null = null;
const runtimeContent = process.env.CMS_RUNTIME_CONTENT === '1';
const getRuntimeContent = cache(async () => {
  await connection();
  return isCmsConfigured ? fetchCmsContent() : null;
});

export function getCmsContent(): Promise<CmsContent | null> {
  if (runtimeContent) return getRuntimeContent();
  if (!isCmsConfigured) return Promise.resolve(null);
  return contentPromise ??= fetchCmsContent();
}

async function fetchCmsContent(): Promise<CmsContent | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    // Cache-busting query param: Next.js caches build-time fetches in
    // .next/cache/fetch-cache and REUSES them across rebuilds in the same
    // directory — so a rebuild after a CMS edit would silently serve the
    // old content. A unique URL per build forces a fresh fetch.
    const res = await fetch(`${apiUrl}/api/content?_=${Date.now()}`, {
      signal: controller.signal,
      ...(runtimeContent ? { cache: 'no-store' } : {}),
    });
    clearTimeout(timer);
    if (!res.ok) {
      console.warn(`[cms] GET /api/content returned ${res.status} — using local data.`);
      return null;
    }
    const data = (await res.json()) as {
      companies?: Raw[];
      projects?: Raw[];
      deliveredProjects?: Raw[];
      writtenTestimonials?: Raw[];
      videoTestimonials?: Raw[];
      collaborations?: Raw[];
      leaders?: Raw[];
    };
    const leaders = (data.leaders || []).map(mapLeader);
    const roles = (data.leaders || []).map((x) => String(x.role || ''));
    const chairman = leaders.find((_, i) => roles[i] === 'chairman') || null;
    const directors = (data.leaders || [])
      .filter((x) => String(x.role) === 'director')
      .map(mapDirector);
    return {
      companies: (data.companies || []).map(mapCompany),
      projects: (data.projects || []).map(mapProject),
      deliveredProjects: (data.deliveredProjects || []).map(mapProject),
      writtenTestimonials: (data.writtenTestimonials || []).map(mapWritten),
      videoTestimonials: (data.videoTestimonials || []).map(mapVideo),
      collaborations: (data.collaborations || []).map(mapCollaboration),
      leaders,
      chairman,
      directors,
    };
  } catch (err) {
    console.warn(
      `[cms] Could not reach the CMS at ${apiUrl} (${err instanceof Error ? err.message : 'fetch failed'}) — using local data.`,
    );
    return null;
  }
}
