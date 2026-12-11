/**
 * Admin API — JWT required. Generic CRUD for the six content entities plus
 * image upload and dashboard counts.
 *
 * Business rules enforced here (not just in the UI):
 * - slug is auto-generated from name/title when empty, and must be unique.
 * - A written testimonial can only be published when permission = true.
 * - A video testimonial requires a valid YouTube URL.
 * - A project with status = delivered is never featured (featured is forced
 *   off) — delivered developments belong in delivered_projects.
 * - company_id / project_id references must exist.
 */
const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { pool } = require('../db');
const { requireAuth } = require('../auth');
const { slugify, isUrl, isValidYouTubeUrl, toBool, toInt, toJsonArray } = require('../validate');

const router = express.Router();
// NOTE: auth is applied per-route below (not router.use), so this router
// never intercepts non-API paths such as /admin (the React panel).

/* ---------------- entity definitions ---------------- */

const ENTITIES = {
  companies: {
    table: 'companies',
    label: 'Company',
    orderBy: 'sort_order ASC, name ASC',
    fields: {
      name: { required: true },
      slug: { slugFrom: 'name' },
      legal_name: {},
      type: { enum: ['development', 'advisory', 'other'], def: 'other' },
      tagline: {},
      description: { textarea: true },
      focus_json: { jsonArray: true },
      website_url: { url: true },
      website_label: {},
      website_verified: { bool: true },
      logo_url: { url: true },
      image_url: { url: true },
      image_caption: {},
      image_position: {},
      cta: {},
      status: { enum: ['draft', 'published'], def: 'draft' },
      verified: { bool: true },
      sort_order: { int: true, def: 0 },
    },
  },
  projects: {
    table: 'projects',
    label: 'Project',
    orderBy: 'featured DESC, featured_order ASC, title ASC',
    fields: {
      title: { required: true },
      slug: { slugFrom: 'title' },
      company_id: { int: true, nullable: true, fk: 'companies' },
      location: {},
      status: { enum: ['ongoing', 'upcoming', 'delivered'], def: 'ongoing' },
      status_label: {},
      description: { textarea: true },
      image_url: { url: true },
      image_caption: {},
      image_position: {},
      external_url: { url: true },
      internal_href: {},
      external_link: { bool: true },
      facts_json: { jsonArray: true },
      approvals: {},
      amenities_json: { jsonArray: true },
      featured: { bool: true },
      featured_order: { int: true, def: 0 },
      is_demo: { bool: true },
      demo_note: {},
      published: { bool: true },
      verified: { bool: true },
    },
  },
  delivered_projects: {
    table: 'delivered_projects',
    label: 'Delivered Project',
    orderBy: 'delivery_date DESC, title ASC',
    fields: {
      title: { required: true },
      slug: { slugFrom: 'title' },
      company_id: { int: true, nullable: true, fk: 'companies' },
      location: {},
      delivery_year: { int: true, nullable: true },
      delivery_date: { date: true, nullable: true },
      description: { textarea: true },
      image_url: { url: true },
      image_caption: {},
      gallery_json: { jsonArray: true },
      completion_details: { textarea: true },
      published: { bool: true },
      verified: { bool: true },
    },
  },
  testimonials: {
    table: 'testimonials',
    label: 'Testimonial',
    orderBy: 'created_at ASC',
    fields: {
      kind: { enum: ['written', 'video'], def: 'written' },
      title: {},
      customer_name: { required: true },
      quote: { textarea: true },
      project_id: { int: true, nullable: true, fk: 'projects' },
      company_id: { int: true, nullable: true, fk: 'companies' },
      image_url: { url: true },
      youtube_url: { url: true },
      permission: { bool: true },
      published: { bool: true },
      verified: { bool: true },
    },
  },
  collaborations: {
    table: 'collaborations',
    label: 'Collaboration',
    orderBy: 'sort_order ASC, org_name ASC',
    fields: {
      org_name: { required: true },
      slug: { slugFrom: 'org_name' },
      logo_url: { url: true },
      wordmark: { bool: true, def: true },
      relationship: {},
      note: {},
      verified: { bool: true },
      approved: { bool: true },
      sort_order: { int: true, def: 0 },
      published: { bool: true },
    },
  },
  leaders: {
    table: 'leaders',
    label: 'Leader',
    orderBy: 'sort_order ASC, name ASC',
    fields: {
      name: { required: true },
      slug: { slugFrom: 'name' },
      role: { enum: ['chairman', 'director'], def: 'director' },
      designation: {},
      photo_url: { url: true },
      message: { textarea: true },
      bio: { textarea: true },
      quote_note: {},
      areas_json: { jsonArray: true },
      sort_order: { int: true, def: 0 },
      published: { bool: true },
      verified: { bool: true },
    },
  },
};

/* ---------------- helpers ---------------- */

function camel(row) {
  const out = {};
  for (const [k, v] of Object.entries(row)) {
    out[k.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] = v;
  }
  return out;
}

function toSnake(key) {
  return key.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
}

function entityOr404(req, res) {
  const e = ENTITIES[req.params.entity];
  if (!e) {
    res.status(404).json({ error: `Unknown entity: ${req.params.entity}` });
    return null;
  }
  return e;
}

/** Validate + normalise a create/update body. Returns { values, error }. */
async function normalise(e, body, id) {
  const values = {};
  for (const [field, spec] of Object.entries(e.fields)) {
    let v = body[field];
    if (v === undefined) v = body[toSnake(field)] !== undefined ? body[toSnake(field)] : undefined;
    // camelCase input from the React admin
    if (v === undefined) {
      const camelKey = field.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
      if (body[camelKey] !== undefined) v = body[camelKey];
    }
    if (v === undefined || v === null || v === '') {
      if (spec.required) return { error: `${field} is required.` };
      values[field] = spec.nullable ? null : spec.def !== undefined ? spec.def : null;
      if (spec.jsonArray) values[field] = null;
      if (spec.bool) values[field] = spec.def !== undefined ? (spec.def ? 1 : 0) : 0;
      if (spec.int && !spec.nullable) values[field] = spec.def !== undefined ? spec.def : 0;
      continue;
    }
    if (spec.bool) values[field] = toBool(v) ? 1 : 0;
    else if (spec.int) values[field] = toInt(v);
    else if (spec.jsonArray) values[field] = JSON.stringify(toJsonArray(v));
    else if (spec.url && !isUrl(v)) return { error: `${field} must be a valid URL.` };
    else if (spec.enum && !spec.enum.includes(v)) return { error: `${field} must be one of: ${spec.enum.join(', ')}.` };
    else if (spec.date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v))) return { error: `${field} must be a date (YYYY-MM-DD).` };
      values[field] = String(v);
    } else values[field] = String(v);
    if (spec.url && values[field] !== undefined && typeof values[field] === 'string' && !isUrl(values[field])) {
      return { error: `${field} must be a valid URL.` };
    }
  }
  // slug: generate from the source field when empty, then enforce uniqueness.
  for (const [field, spec] of Object.entries(e.fields)) {
    if (spec.slugFrom && !values[field]) {
      values[field] = slugify(values[spec.slugFrom] || '');
    }
  }
  if (values.slug) {
    const [rows] = await pool.query(
      `SELECT id FROM ${e.table} WHERE slug = ? ${id ? 'AND id <> ?' : ''}`,
      id ? [values.slug, id] : [values.slug],
    );
    if (rows.length) return { error: `Slug "${values.slug}" is already in use.` };
  }
  // FK references must exist.
  for (const [field, spec] of Object.entries(e.fields)) {
    if (spec.fk && values[field]) {
      const [rows] = await pool.query(`SELECT id FROM ${spec.fk} WHERE id = ?`, [values[field]]);
      if (!rows.length) return { error: `${field} references a ${spec.fk} record that does not exist.` };
    }
  }
  return { values };
}

/** Entity-specific business rules. Returns an error string or null. */
function businessRules(entity, values) {
  if (entity === 'testimonials') {
    if (values.kind === 'video' && !isValidYouTubeUrl(values.youtube_url || '')) {
      return 'A video testimonial needs a valid YouTube URL (watch, youtu.be or Shorts link).';
    }
    if (values.kind === 'written' && values.published === 1 && values.permission !== 1) {
      return 'A written testimonial can only be published when the customer’s publication permission is confirmed (permission = yes).';
    }
  }
  if (entity === 'projects') {
    if (values.status === 'delivered' && values.featured === 1) {
      // A delivered development is never a featured project — it belongs in Delivered Projects.
      values.featured = 0;
    }
  }
  return null;
}

/* ---------------- routes ---------------- */

router.get('/api/admin/counts', requireAuth, async (req, res, next) => {
  try {
    const out = {};
    for (const [key, e] of Object.entries(ENTITIES)) {
      const [[total]] = await pool.query(`SELECT COUNT(*) AS n FROM ${e.table}`);
      const [[pub]] = await pool.query(
        `SELECT COUNT(*) AS n FROM ${e.table} WHERE ${e.table === 'companies' ? "status = 'published'" : 'published = 1'}`,
      );
      out[key] = { total: total.n, published: pub.n };
    }
    const [[admins]] = await pool.query('SELECT COUNT(*) AS n FROM admins');
    out.admins = { total: admins.n };
    res.json(out);
  } catch (err) {
    next(err);
  }
});

router.get('/api/admin/:entity', requireAuth, async (req, res, next) => {
  const e = entityOr404(req, res);
  if (!e) return;
  try {
    const [rows] = await pool.query(`SELECT * FROM ${e.table} ORDER BY ${e.orderBy}`);
    res.json(rows.map(camel));
  } catch (err) {
    next(err);
  }
});

router.get('/api/admin/:entity/:id', requireAuth, async (req, res, next) => {
  const e = entityOr404(req, res);
  if (!e) return;
  try {
    const [rows] = await pool.query(`SELECT * FROM ${e.table} WHERE id = ?`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: `${e.label} not found.` });
    res.json(camel(rows[0]));
  } catch (err) {
    next(err);
  }
});

/* ---------------- image upload ---------------- */

const UPLOADS_DIR = path.join(__dirname, '..', '..', process.env.UPLOADS_DIR || 'uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOADS_DIR,
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const safe = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
      cb(null, safe);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.mimetype);
    cb(ok ? null : new Error('Only JPG, PNG, WebP or GIF images (max 5 MB) are allowed.'), ok);
  },
});

router.post('/api/admin/upload', requireAuth, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image file received.' });
  res.json({ url: `/uploads/${req.file.filename}`, filename: req.file.filename, size: req.file.size });
});

router.post('/api/admin/:entity', requireAuth, async (req, res, next) => {
  const e = entityOr404(req, res);
  if (!e) return;
  try {
    const { values, error } = await normalise(e, req.body || {});
    if (error) return res.status(400).json({ error });
    const ruleError = businessRules(req.params.entity, values);
    if (ruleError) return res.status(400).json({ error: ruleError });
    const cols = Object.keys(values);
    const [result] = await pool.query(
      `INSERT INTO ${e.table} (${cols.map((c) => `\`${c}\``).join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`,
      cols.map((c) => values[c]),
    );
    const [rows] = await pool.query(`SELECT * FROM ${e.table} WHERE id = ?`, [result.insertId]);
    res.status(201).json(camel(rows[0]));
  } catch (err) {
    next(err);
  }
});

router.put('/api/admin/:entity/:id', requireAuth, async (req, res, next) => {
  const e = entityOr404(req, res);
  if (!e) return;
  try {
    const [existing] = await pool.query(`SELECT * FROM ${e.table} WHERE id = ?`, [req.params.id]);
    if (!existing.length) return res.status(404).json({ error: `${e.label} not found.` });
    // Merge: missing fields keep their current values (partial update).
    const merged = { ...existing[0] };
    for (const [k, v] of Object.entries(req.body || {})) {
      const snake = toSnake(k);
      if (snake in e.fields) merged[snake] = v;
    }
    const { values, error } = await normalise(e, merged, Number(req.params.id));
    if (error) return res.status(400).json({ error });
    const ruleError = businessRules(req.params.entity, values);
    if (ruleError) return res.status(400).json({ error: ruleError });
    const cols = Object.keys(values);
    await pool.query(
      `UPDATE ${e.table} SET ${cols.map((c) => `\`${c}\` = ?`).join(', ')} WHERE id = ?`,
      [...cols.map((c) => values[c]), req.params.id],
    );
    const [rows] = await pool.query(`SELECT * FROM ${e.table} WHERE id = ?`, [req.params.id]);
    res.json(camel(rows[0]));
  } catch (err) {
    next(err);
  }
});

router.delete('/api/admin/:entity/:id', requireAuth, async (req, res, next) => {
  const e = entityOr404(req, res);
  if (!e) return;
  try {
    const [result] = await pool.query(`DELETE FROM ${e.table} WHERE id = ?`, [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: `${e.label} not found.` });
    res.json({ ok: true });
  } catch (err) {
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(400).json({ error: 'This record is still referenced by another record — remove those references first.' });
    }
    next(err);
  }
});

module.exports = router;
