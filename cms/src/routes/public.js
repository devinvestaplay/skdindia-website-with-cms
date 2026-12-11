/**
 * Public read API — no auth. Only published + verified content is ever
 * returned. Drafts, unverified and unapproved rows are invisible here.
 */
const express = require('express');
const { pool } = require('../db');
const { ping } = require('../db');

const router = express.Router();

function parseJson(v, fallback) {
  if (v === null || v === undefined) return fallback;
  if (Array.isArray(v) || typeof v === 'object') return v;
  try {
    const p = JSON.parse(v);
    return p === null ? fallback : p;
  } catch {
    return fallback;
  }
}

function camel(row) {
  const out = {};
  for (const [k, v] of Object.entries(row)) {
    out[k.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] = v;
  }
  return out;
}

function company(row) {
  const c = camel(row);
  c.focus = parseJson(row.focus_json, []);
  c.websiteVerified = row.website_verified === 1;
  c.verified = row.verified === 1;
  delete c.focusJson;
  return c;
}

function project(row) {
  const p = camel(row);
  p.facts = parseJson(row.facts_json, []);
  p.amenities = parseJson(row.amenities_json, []);
  p.featured = row.featured === 1;
  p.external = row.external_link === 1;
  p.real = row.is_demo !== 1;
  p.href = row.external_link === 1 ? row.external_url : row.internal_href || '/projects';
  p.demoNote = row.demo_note || undefined;
  p.verified = row.verified === 1;
  p.published = row.published === 1;
  delete p.factsJson;
  delete p.amenitiesJson;
  delete p.externalLink;
  delete p.isDemo;
  if (!p.demoNote) delete p.demoNote;
  return p;
}

function delivered(row) {
  const d = camel(row);
  d.gallery = parseJson(row.gallery_json, []);
  d.deliveryYear = row.delivery_year ? String(row.delivery_year) : undefined;
  d.completionEvidence = row.completion_details || undefined;
  d.status = 'delivered';
  d.statusLabel = 'Delivered';
  d.href = '/delivered-projects';
  d.external = false;
  d.featured = false;
  d.real = true;
  d.verified = row.verified === 1;
  d.published = row.published === 1;
  delete d.galleryJson;
  if (!d.deliveryYear) delete d.deliveryYear;
  delete d.completionDetails;
  return d;
}

function testimonial(row) {
  const t = camel(row);
  t.permission = row.permission === 1;
  t.verified = row.verified === 1;
  t.published = row.published === 1;
  return t;
}

function collaboration(row) {
  const c = camel(row);
  c.name = row.org_name;
  c.wordmark = row.wordmark === 1;
  c.verified = row.verified === 1;
  c.approved = row.approved === 1;
  c.published = row.published === 1;
  delete c.orgName;
  return c;
}

function leader(row) {
  const l = camel(row);
  l.areasOfWork = parseJson(row.areas_json, []);
  l.quote = row.message || '';
  l.bio = row.bio || '';
  l.photo = row.photo_url || '';
  l.quoteNote = row.quote_note || '';
  l.verified = row.verified === 1;
  l.published = row.published === 1;
  delete l.areasJson;
  delete l.photoUrl;
  if (!l.quoteNote) delete l.quoteNote;
  return l;
}

const PUBLIC_WHERE = {
  companies: `status = 'published' AND verified = 1`,
  projects: `p.published = 1 AND p.verified = 1`,
  delivered: `d.published = 1 AND d.verified = 1`,
  testimonials: `t.published = 1 AND t.verified = 1`,
  collaborations: `published = 1 AND verified = 1 AND approved = 1`,
  leaders: `published = 1 AND verified = 1`,
};

async function getCompanies() {
  const [rows] = await pool.query(
    `SELECT * FROM companies WHERE ${PUBLIC_WHERE.companies} ORDER BY sort_order ASC, name ASC`,
  );
  return rows.map(company);
}

async function getProjects() {
  const [rows] = await pool.query(
    `SELECT p.*, c.name AS company_name, c.slug AS company_slug
     FROM projects p LEFT JOIN companies c ON c.id = p.company_id
     WHERE ${PUBLIC_WHERE.projects} ORDER BY p.featured DESC, p.featured_order ASC, p.title ASC`,
  );
  return rows.map((r) => {
    const p = project(r);
    p.companyId = r.company_slug || 'group';
    p.companyLabel = r.company_name || 'SKD Group';
    delete p.companyName;
    delete p.companySlug;
    return p;
  });
}

async function getDelivered() {
  const [rows] = await pool.query(
    `SELECT d.*, c.name AS company_name, c.slug AS company_slug
     FROM delivered_projects d LEFT JOIN companies c ON c.id = d.company_id
     WHERE ${PUBLIC_WHERE.delivered} ORDER BY d.delivery_date DESC, d.title ASC`,
  );
  return rows.map((r) => {
    const d = delivered(r);
    d.companyId = r.company_slug || 'group';
    d.companyLabel = r.company_name || 'SKD Group';
    delete d.companyName;
    delete d.companySlug;
    return d;
  });
}

async function getWritten() {
  const [rows] = await pool.query(
    `SELECT t.*, p.title AS project_title, c.slug AS company_slug
     FROM testimonials t
     LEFT JOIN projects p ON p.id = t.project_id
     LEFT JOIN companies c ON c.id = t.company_id
     WHERE ${PUBLIC_WHERE.testimonials} AND t.kind = 'written' AND t.permission = 1
     ORDER BY t.created_at ASC`,
  );
  return rows.map((r) => {
    const t = testimonial(r);
    t.name = r.customer_name;
    t.project = r.project_title || '';
    t.companyId = r.company_slug || 'skd-empire';
    t.real = true;
    delete t.projectTitle;
    delete t.companySlug;
    return t;
  });
}

async function getVideo() {
  const [rows] = await pool.query(
    `SELECT t.*, p.title AS project_title
     FROM testimonials t
     LEFT JOIN projects p ON p.id = t.project_id
     WHERE ${PUBLIC_WHERE.testimonials} AND t.kind = 'video' AND t.youtube_url IS NOT NULL AND t.youtube_url <> ''
     ORDER BY t.created_at ASC`,
  );
  return rows.map((r) => {
    const t = testimonial(r);
    t.customerName = r.customer_name;
    t.youtubeUrl = r.youtube_url;
    t.project = r.project_title || '';
    t.real = true;
    delete t.projectTitle;
    return t;
  });
}

async function getCollaborations() {
  const [rows] = await pool.query(
    `SELECT * FROM collaborations WHERE ${PUBLIC_WHERE.collaborations} ORDER BY sort_order ASC, org_name ASC`,
  );
  return rows.map(collaboration);
}

async function getLeaders() {
  const [rows] = await pool.query(
    `SELECT * FROM leaders WHERE ${PUBLIC_WHERE.leaders} ORDER BY sort_order ASC, name ASC`,
  );
  return rows.map(leader);
}

router.get('/health', async (req, res) => {
  let db = false;
  try {
    db = await ping();
  } catch {
    db = false;
  }
  res.json({ ok: true, db, service: 'skd-india-cms', time: new Date().toISOString() });
});

router.get('/api/companies', async (req, res, next) => {
  try {
    res.json(await getCompanies());
  } catch (e) {
    next(e);
  }
});

router.get('/api/projects', async (req, res, next) => {
  try {
    const all = await getProjects();
    if (req.query.featured === '1') return res.json(all.filter((p) => p.featured && p.status !== 'delivered'));
    res.json(all);
  } catch (e) {
    next(e);
  }
});

router.get('/api/delivered-projects', async (req, res, next) => {
  try {
    res.json(await getDelivered());
  } catch (e) {
    next(e);
  }
});

router.get('/api/testimonials', async (req, res, next) => {
  try {
    const kind = req.query.kind;
    if (kind === 'written') return res.json(await getWritten());
    if (kind === 'video') return res.json(await getVideo());
    res.json({ written: await getWritten(), video: await getVideo() });
  } catch (e) {
    next(e);
  }
});

router.get('/api/collaborations', async (req, res, next) => {
  try {
    res.json(await getCollaborations());
  } catch (e) {
    next(e);
  }
});

router.get('/api/leaders', async (req, res, next) => {
  try {
    res.json(await getLeaders());
  } catch (e) {
    next(e);
  }
});

/** One call for the website build: all published content, grouped by type. */
router.get('/api/content', async (req, res, next) => {
  try {
    const [companies, projects, deliveredProjects, written, video, collaborations, leaders] =
      await Promise.all([
        getCompanies(),
        getProjects(),
        getDelivered(),
        getWritten(),
        getVideo(),
        getCollaborations(),
        getLeaders(),
      ]);
    res.json({
      companies,
      projects,
      deliveredProjects,
      writtenTestimonials: written,
      videoTestimonials: video,
      collaborations,
      leaders,
      chairman: leaders.find((l) => l.role === 'chairman') || null,
      directors: leaders.filter((l) => l.role === 'director'),
    });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
