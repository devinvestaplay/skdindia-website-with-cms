# SKD India CMS — Setup Guide

The SKD India website's content is managed by your **own CMS**: a Node.js +
Express backend with a MySQL database, and a React admin panel served by the
same backend. No Sanity, no third-party CMS account, no monthly fee — the
backend and the database live on a host you control.

**What is where**

| Piece | Location |
|---|---|
| Backend (Node.js + Express + MySQL) | `cms/` (this folder) |
| Admin panel (React + Vite, built output served at `/admin`) | `cms/admin/` |
| Database schema (versioned migrations) | `cms/migrations/` |
| Seed (admin user + verified content) | `cms/scripts/seed.js` |
| Uploaded images | `cms/uploads/` (served at `/uploads/`) |
| Website (reads the CMS at build time) | repo root (`src/`, `package.json` at the top level) |

## Requirements

- **Node.js 18+** (the website already needs Node 20+; same install works).
- **MySQL 8** (or MariaDB 10.6+) — a server, not just the client.
- Nothing else. No paid service, no external account.

## 1. Install MySQL and create the database

On Ubuntu/Debian:

```bash
sudo apt-get update
sudo apt-get install -y mysql-server
sudo mysql_secure_installation   # answer the prompts; set a root password
```

Then create the database and a dedicated user (run `sudo mysql` as root):

```sql
CREATE DATABASE skd_india_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'skd_cms'@'127.0.0.1' IDENTIFIED BY '<choose a strong password>';
GRANT ALL PRIVILEGES ON skd_india_cms.* TO 'skd_cms'@'127.0.0.1';
FLUSH PRIVILEGES;
```

> If MySQL is on the same machine as the backend (the normal case), the user
> is `'skd_cms'@'127.0.0.1'`. If the database is on another host, use that
> host instead and set `DB_HOST` accordingly.

## 2. Configure the backend

```bash
cd cms
npm install
cp .env.example .env
```

Edit `.env` and fill in **your own values** (never commit `.env`):

```ini
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=skd_cms
DB_PASSWORD=<the password from step 1>
DB_NAME=skd_india_cms

# Long random string — generate one:
#   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=<paste the generated string>

ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=<choose a strong password — 10+ characters, upper + lower + number>
ADMIN_NAME=Your Name

PORT=4000
CORS_ORIGIN=http://localhost:5173,http://localhost:4000
```

## 3. Create the tables and seed the content

```bash
npm run migrate   # creates all tables (safe to re-run)
npm run seed      # creates the admin user + the verified website content
```

The seed **refuses to run** with a missing or weak admin password — there is
no default password anywhere in this project. It seeds only the verified
content of the repo's `src/data/` files: SKD Empire, SKD Propworld, the three
real projects (SKD Anandvan, YEIDA Authority Residential Plots, Noida
Commercial Tower), SKD Empire + SKD Propworld as collaborations (wordmarks),
Er. Pawan Mishra and Mrs. Aarti Mishra. Delivered projects and testimonials
are intentionally **not** seeded — none are verified yet; they must only be
added when real, approved content exists. Re-running the seed is safe:
existing records are skipped.

## 4. Start the backend and open the admin panel

```bash
npm start
```

- Admin panel: **http://localhost:4000/admin** — sign in with the
  `ADMIN_EMAIL` / `ADMIN_PASSWORD` from step 2.
- Health check: http://localhost:4000/health — `{"ok":true,"db":true}`.
- Public content feed: http://localhost:4000/api/content

For development of the admin panel itself:

```bash
cd cms/admin
npm install
npm run dev      # http://localhost:5173, API calls proxied to :4000
```

## 5. Connect the website

At the repo root, copy `.env.local.example` to `.env.local` and set:

```ini
CMS_API_URL=http://localhost:4000
```

The website uses `CMS_API_URL` at runtime to save new enquiries. Run
`npm run migrate` in `cms/` before deploying the updated CMS, and set
`CMS_API_URL` on the running Next.js server. Signed-in admins can open
**Enquiries** to view submissions. Website visitors can continue on
WhatsApp after their enquiry is saved.

For previews of bundled `/images/…` paths, deploy the repository's
`public/images/` directory alongside `cms/` with the same directory layout.
Uploaded images are served by the CMS from `/uploads/`.

## Standalone PM2 deployment

Build the admin panel with `npm run build` in `cms/admin/`. Then build the
website with `CMS_RUNTIME_CONTENT=1` and
`CMS_PROXY_URL=http://127.0.0.1:4004` in the build environment, and run
`node scripts/package-deploy.mjs` from the project root.

The resulting PM2 configuration runs the website on port 3005 and the CMS on
loopback port 4004. The public website proxies `/admin/`, the admin and
authentication APIs, and `/uploads/` to the CMS. The website uses the live
CMS database for published content when handling a request.

On the VPS, keep the production database settings and JWT secret in
`cms/.env`, and retain the current CMS upload directory. If `CORS_ORIGIN`
is restricted, include the public HTTPS website origin. Install the locked
production dependencies in both the website directory and `cms/` on Linux.
Run `npm run migrate` in `cms/`, then run
`pm2 startOrRestart ecosystem.config.cjs --update-env` and `pm2 save` from
the deployment root. Keep the existing HTTPS reverse proxy pointed at web
port 3005.

Then:

```bash
npm install
npm run build
```

The build fetches the published content from the CMS. If the CMS is down or
`CMS_API_URL` is empty, the build still succeeds and the site renders from
the local data in `src/data/` — a CMS outage never breaks the site.
After editing content in the admin panel, **rebuild the website** for the
change to go live. The site builds as a standalone Node server
(`output: 'standalone'` in `next.config.ts`); run it with:

```bash
PORT=4173 node .next/standalone/server.js
```

## How the pieces fit

```
Admin edits content in the React panel (/admin)
        → Express API (JWT-protected) → MySQL
Website build (npm run build) reads GET /api/content
        → published + verified rows only → prerendered pages,
          served by the standalone Node server (.next/standalone/server.js)
```

Only rows that are **published and verified** ever reach the public API.
Drafts, unverified records, unapproved collaborations and written
testimonials without publication permission are invisible to the site.

## Deploy note (production)

The backend + MySQL need a host — local first, to prove it end to end.
For production, the natural home is **your VPS** (the one already running
Sundeep Eye Care): install Node.js + MySQL there, copy this `cms/` folder,
set `.env` for that host, run `npm run migrate && npm run seed`, and run the
backend with a process manager (`pm2` or `systemd`) behind the same
reverse proxy as the other sites. Point the website's `CMS_API_URL` at the
deployed backend URL, rebuild the site, and serve it with the standalone
server (`node .next/standalone/server.js`, `PORT` env) behind the same
reverse proxy. A free-tier MySQL host is the
other option if you prefer not to use the VPS — pick one, but **do not
deploy anything on a paid plan without confirming it first**. Nothing in
this guide spends money.

## Troubleshooting

- **`JWT_SECRET is not set` on start:** fill in `JWT_SECRET` in `.env`.
- **Cannot connect to MySQL (`ECONNREFUSED` / `ER_ACCESS_DENIED_ERROR`):**
  check the service is running (`sudo service mysql status`), and that
  `DB_HOST` / `DB_USER` / `DB_PASSWORD` / `DB_NAME` in `.env` match step 1.
- **Seed refuses with a password error:** the password must be 10+
  characters with upper + lower + a number, and not a common password.
- **Admin panel shows "not built yet":** run `npm run build` inside
  `cms/admin/` (the backend serves the built output from `admin/dist/`).
- **Website build shows local content, not CMS content:** check
  `CMS_API_URL` in `.env.local` at the repo root and that the CMS is running;
  the build logs a `[cms]` warning when the fetch fails.
- **Upload fails:** images must be JPG/PNG/WebP/GIF and under 5 MB.
- **Forgot the admin password:** the seed never overwrites an existing admin,
  so reset it directly in MySQL. Generate a hash, then update the row:
  `node -e "console.log(require('bcryptjs').hashSync('YourNewPass123',12))"`
  then `UPDATE admins SET password_hash='<hash>' WHERE email='you@example.com';`
