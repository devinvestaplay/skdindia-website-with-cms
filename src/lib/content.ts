import { getCmsContent, type CmsContent } from './cms';
import { companies as localCompanies, type Company } from '@/data/companies';
import { projects as localProjects, type Project } from '@/data/projects';
import {
  writtenTestimonials as localWritten,
  videoTestimonials as localVideo,
  type WrittenTestimonial,
  type VideoTestimonial,
} from '@/data/testimonials';
import { collaborations as localCollaborations, type Collaboration } from '@/data/collaborations';
import {
  chairman as localChairman,
  director as localDirector,
  type Leader,
  type Director,
} from '@/data/leadership';

/**
 * Content layer — the single place the site reads content.
 *
 * The custom SKD India CMS (Node.js + Express + MySQL, see cms/CMS-SETUP.md)
 * is the source of truth WHEN CMS_API_URL is set; otherwise the local files
 * in src/data/ are used. Every loader follows the same rule:
 *   not configured  → local data, no network call
 *   fetch fails      → local data (a CMS outage never breaks the site)
 *   fetch returns nothing → local data (an empty CMS result is not an error)
 *
 * Two exceptions, by design:
 * - Delivered projects have NO local data in this repo — the
 *   src/data/delivered-projects.json file is YEIDA sector highlights rendered
 *   by the Delivered section, not delivered developments. Verified delivered
 *   developments live only in the CMS; with no CMS configured the list is
 *   empty. (No component reads this loader yet — it exists for the day a
 *   verified delivered development is added.)
 * - Written and video testimonials have no local data (both arrays are empty
 *   in src/data/testimonials.ts), so an empty CMS result correctly means
 *   "none" and the sections render their empty states.
 *
 * By default content is fetched at build time. With CMS_RUNTIME_CONTENT=1
 * in both the build and server environment, requests read current CMS content.
 */

async function cms(): Promise<CmsContent | null> {
  return getCmsContent();
}

function nonEmpty<T>(arr: T[] | undefined | null): T[] | null {
  return arr && arr.length > 0 ? arr : null;
}

export async function getCompanies(): Promise<Company[]> {
  const c = await cms();
  return nonEmpty(c?.companies) ?? localCompanies;
}

export async function getProjects(): Promise<Project[]> {
  const c = await cms();
  return nonEmpty(c?.projects) ?? localProjects;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const all = await getProjects();
  return all.filter((p) => p.featured);
}

export async function getDeliveredProjects(): Promise<Project[]> {
  const c = await cms();
  if (!c) return [];
  return c.deliveredProjects;
}

export async function getWrittenTestimonials(): Promise<WrittenTestimonial[]> {
  const c = await cms();
  if (!c) return localWritten;
  return c.writtenTestimonials;
}

export async function getVideoTestimonials(): Promise<VideoTestimonial[]> {
  const c = await cms();
  if (!c) return localVideo;
  return c.videoTestimonials;
}

export async function getCollaborations(): Promise<Collaboration[]> {
  const c = await cms();
  return nonEmpty(c?.collaborations) ?? localCollaborations;
}

export async function getLeadership(): Promise<{ chairman: Leader; director: Director }> {
  const fallback = { chairman: localChairman, director: localDirector };
  const c = await cms();
  if (!c) return fallback;
  return {
    chairman: c.chairman ?? localChairman,
    director: c.directors[0] ?? localDirector,
  };
}
