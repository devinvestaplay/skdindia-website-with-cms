/**
 * SKD India CMS — Express backend.
 *
 * Serves:
 *   GET  /health                  — health check (also used by the website build)
 *   GET  /api/companies|projects|delivered-projects|testimonials|collaborations|leaders|content
 *        — public read API (published + verified only, no auth)
 *   POST /api/auth/login|logout   — admin sign-in (JWT in an httpOnly cookie)
 *   GET  /api/auth/me             — current admin
 *   POST /api/auth/change-password
 *   /api/admin/*                  — JWT-protected CRUD + image upload
 *   /uploads/*                    — uploaded images
 *   /admin/*                      — the React admin panel (built output in admin/dist)
 *
 * Config via .env (see .env.example). Never commit .env.
 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const publicRoutes = require('./routes/public');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const enquiryRoutes = require('./routes/enquiries');

const app = express();
const PORT = Number(process.env.PORT || 4000);
const HOST = process.env.CMS_BIND_HOST || '0.0.0.0';

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use((req, res, next) => {
  const origin = req.get('Origin');
  if (!origin || origin === `${req.protocol}://${req.get('Host')}`) return next();

  if (allowedOrigins.length > 0 && !allowedOrigins.includes(origin)) {
    return res.status(403).json({ error: 'Origin not allowed.' });
  }

  return cors({ origin, credentials: true })(req, res, next);
});
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(publicRoutes);
app.use(authRoutes);
app.use(enquiryRoutes);
app.use(adminRoutes);

const UPLOADS_DIR = path.join(__dirname, '..', process.env.UPLOADS_DIR || 'uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d' }));
app.use('/images', express.static(path.join(__dirname, '..', '..', 'public', 'images')));

// React admin panel (built output). In development run `npm run dev` inside
// admin/ instead — its Vite dev server proxies /api to this backend.
const ADMIN_DIST = path.join(__dirname, '..', 'admin', 'dist');
const ADMIN_INDEX = path.join(ADMIN_DIST, 'index.html');
if (fs.existsSync(ADMIN_INDEX)) {
  app.get('/admin', (req, res) => res.sendFile(ADMIN_INDEX));
  app.use('/admin', express.static(ADMIN_DIST, { maxAge: '1h' }));
  app.get('/admin/*', (req, res) => res.sendFile(ADMIN_INDEX));
} else {
  app.get('/admin', (req, res) =>
    res.status(503).json({
      error: 'Admin panel is not built yet. Run `npm run build` inside cms/admin/ first (see CMS-SETUP.md).',
    }),
  );
}

app.get('/', (req, res) => res.redirect('/admin'));

app.use((req, res) => res.status(404).json({ error: 'Not found.' }));

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ error: 'Image is too large — max 5 MB.' });
  }
  if (err && err.message && err.message.startsWith('Only JPG')) {
    return res.status(400).json({ error: err.message });
  }
  console.error('API error:', err && err.message ? err.message : err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

if (require.main === module) {
  if (!process.env.JWT_SECRET) {
    console.error('FATAL: JWT_SECRET is not set in .env — refusing to start. See .env.example.');
    process.exit(1);
  }
  app.listen(PORT, HOST, () => {
    console.log(`SKD India CMS listening on http://localhost:${PORT}`);
    console.log(`Admin panel: http://localhost:${PORT}/admin`);
    console.log(`Public API:  http://localhost:${PORT}/api/content`);
  });
}

module.exports = app;
