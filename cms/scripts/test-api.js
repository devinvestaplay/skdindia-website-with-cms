/**
 * End-to-end API test for the SKD India CMS backend.
 * Usage:
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='<password>' \
 *     node scripts/test-api.js [http://localhost:4000]
 *
 * Exercises: health, public API (published-only), login, CRUD for all six
 * entities, the business rules (written-testimonial permission, YouTube
 * validation, delivered-never-featured), image upload, and logout.
 * Test records are created and deleted again. Exits non-zero on failure.
 */
const BASE = (process.argv[2] || 'http://localhost:4000').replace(/\/$/, '');

const EMAIL = process.env.ADMIN_EMAIL;
const PASSWORD = process.env.ADMIN_PASSWORD;
if (!EMAIL || !PASSWORD) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD first.');
  process.exit(1);
}

let pass = 0;
let fail = 0;
function check(name, ok, extra = '') {
  if (ok) pass++;
  else fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
}

let cookie = '';
async function req(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (cookie) headers.Cookie = cookie;
  if (options.body && typeof options.body === 'object' && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(options.body);
  }
  const res = await fetch(BASE + path, { ...options, headers, redirect: 'manual' });
  const setCookie = res.headers.get('set-cookie');
  if (setCookie) cookie = setCookie.split(';')[0];
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return { status: res.status, json, text };
}

const YT = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'; // 11-char id, validation only
const PNG_1X1 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

async function main() {
  // ---------- public API ----------
  const health = await req('/health');
  check('health returns ok + db:true', health.status === 200 && health.json?.ok === true && health.json?.db === true, JSON.stringify(health.json));

  const content = await req('/api/content');
  check('GET /api/content 200', content.status === 200);
  const c = content.json || {};
  check('seeded companies (2)', Array.isArray(c.companies) && c.companies.length === 2, `got ${c.companies?.length}`);
  check('seeded companies are Empire + Propworld', (c.companies || []).map((x) => x.name).sort().join(',') === 'SKD Empire,SKD Propworld');
  check('seeded project Anandvan', Array.isArray(c.projects) && c.projects.some((p) => p.title === 'SKD Anandvan'));
  check('Anandvan facts present', (c.projects || []).find((p) => p.title === 'SKD Anandvan')?.facts?.length === 4);
  check('Anandvan internal link', (c.projects || []).find((p) => p.title === 'SKD Anandvan')?.href === '/projects/skd-anandvan');
  check('Anandvan image position', (c.projects || []).find((p) => p.title === 'SKD Anandvan')?.imagePosition === 'object-[50%_18%]');
  check('seeded projects (3, no demo)', Array.isArray(c.projects) && c.projects.length === 3 && (c.projects || []).every((p) => p.real === true), `got ${c.projects?.length}`);
  check('YEIDA project present', (c.projects || []).some((p) => p.title === 'YEIDA Authority Residential Plots' && p.companyId === 'skd-propworld'));
  check('Noida project present', (c.projects || []).some((p) => p.title === 'Noida Commercial Tower — Design Proposal' && p.status === 'upcoming'));
  check('Empire image position', (c.companies || []).find((x) => x.name === 'SKD Empire')?.imagePosition === 'object-[50%_18%]');
  check('deliveredProjects empty (none verified)', Array.isArray(c.deliveredProjects) && c.deliveredProjects.length === 0);
  check('writtenTestimonials empty (none verified)', Array.isArray(c.writtenTestimonials) && c.writtenTestimonials.length === 0);
  check('videoTestimonials empty', Array.isArray(c.videoTestimonials) && c.videoTestimonials.length === 0);
  // NOTE (2026-12-09): the repo's src/data/collaborations.ts lists the two
  // group companies — not Omaxe/Godrej as the v2 notes describe. The seed
  // follows the repo data exactly; see scripts/seed.js.
  check('collaborations are SKD Empire + SKD Propworld wordmarks', (c.collaborations || []).map((x) => x.name).sort().join(',') === 'SKD Empire,SKD Propworld' && (c.collaborations || []).every((x) => x.wordmark === true));
  check('chairman is Pawan Mishra', c.chairman?.name === 'Er. Pawan Mishra');
  check('directors include Aarti Mishra', (c.directors || []).some((d) => d.name === 'Mrs. Aarti Mishra'));
  check('Aarti has photo + bio', (() => { const a = (c.directors || []).find((d) => d.name === 'Mrs. Aarti Mishra'); return Boolean(a?.photo) && typeof a?.bio === 'string' && a.bio.length > 100; })());

  // ---------- auth ----------
  const badLogin = await req('/api/auth/login', { method: 'POST', body: { email: EMAIL, password: 'wrong-password-123' } });
  check('wrong password → 401', badLogin.status === 401);
  const login = await req('/api/auth/login', { method: 'POST', body: { email: EMAIL, password: PASSWORD } });
  check('login works', login.status === 200 && login.json?.admin?.email === EMAIL.toLowerCase());
  check('login sets httpOnly cookie', cookie.includes('skd_cms_token'));
  const me = await req('/api/auth/me');
  check('GET /api/auth/me', me.status === 200 && me.json?.admin?.email === EMAIL.toLowerCase());

  const counts = await req('/api/admin/counts');
  check('counts endpoint', counts.status === 200 && counts.json?.companies?.total === 2);

  // ---------- CRUD, one entity of each type ----------
  const created = [];
  async function create(entity, body, expectStatus = 201) {
    const r = await req(`/api/admin/${entity}`, { method: 'POST', body });
    check(`create ${entity} → ${expectStatus}`, r.status === expectStatus, r.status !== expectStatus ? JSON.stringify(r.json) : '');
    if (r.status === 201) created.push([entity, r.json.id]);
    return r;
  }

  // Company (draft — must NOT appear in the public API).
  const draftCo = await create('companies', { name: 'Test Draft Co', type: 'other', status: 'draft', verified: 0 });
  const pubAfterDraft = await req('/api/companies');
  check('draft company hidden from public API', !(pubAfterDraft.json || []).some((x) => x.name === 'Test Draft Co'));
  // Publish it, then it appears; then unpublish via delete later.
  const pubCo = await req(`/api/admin/companies/${draftCo.json.id}`, { method: 'PUT', body: { status: 'published', verified: 1 } });
  check('publish draft company', pubCo.status === 200 && pubCo.json?.status === 'published');
  const pubAfterPublish = await req('/api/companies');
  check('published company appears in public API', (pubAfterPublish.json || []).some((x) => x.name === 'Test Draft Co'));

  // Project (uses the published test company).
  const proj = await create('projects', {
    title: 'Test Project', companyId: draftCo.json.id, location: 'Testville',
    status: 'ongoing', statusLabel: 'Open for Enquiry', description: 'Test.',
    featured: 1, featuredOrder: 9, published: 1, verified: 1,
  });
  // Delivered + featured must be forced off.
  const delivProj = await req(`/api/admin/projects/${proj.json.id}`, { method: 'PUT', body: { status: 'delivered' } });
  check('delivered project is never featured (forced off)', delivProj.status === 200 && delivProj.json?.featured === 0, `featured=${delivProj.json?.featured}`);
  await req(`/api/admin/projects/${proj.json.id}`, { method: 'PUT', body: { status: 'ongoing', featured: 1 } });

  // Delivered project.
  await create('delivered_projects', {
    title: 'Test Delivered', companyId: draftCo.json.id, location: 'Testville',
    deliveryYear: 2024, deliveryDate: '2024-06-01', description: 'Done.',
    published: 1, verified: 1,
  });

  // Testimonials — business rules.
  const noPerm = await req('/api/admin/testimonials', {
    method: 'POST',
    body: { kind: 'written', customerName: 'No Perm', quote: 'Great.', permission: 0, published: 1, verified: 1 },
  });
  check('written testimonial without permission cannot publish → 400', noPerm.status === 400, `got ${noPerm.status}`);
  const written = await create('testimonials', {
    kind: 'written', customerName: 'Happy Buyer', quote: 'Wonderful experience.', permission: 1, published: 1, verified: 1,
  });
  const badYt = await req('/api/admin/testimonials', {
    method: 'POST',
    body: { kind: 'video', customerName: 'Vid', youtubeUrl: 'https://example.com/not-youtube', published: 1, verified: 1 },
  });
  check('video testimonial with bad YouTube URL → 400', badYt.status === 400, `got ${badYt.status}`);
  await create('testimonials', {
    kind: 'video', customerName: 'Vid Person', youtubeUrl: YT, title: 'My story', published: 1, verified: 1,
  });
  const pubTests = await req('/api/testimonials');
  check('published testimonials appear publicly', pubTests.json?.written?.length === 1 && pubTests.json?.video?.length === 1);

  // Collaboration.
  await create('collaborations', { orgName: 'Test Partner', wordmark: 1, verified: 1, approved: 1, published: 1, sortOrder: 9 });

  // Leader.
  await create('leaders', { name: 'Test Director', role: 'director', designation: 'Director', published: 1, verified: 1, sortOrder: 9 });

  // ---------- upload ----------
  const form = new FormData();
  form.append('image', new Blob([PNG_1X1], { type: 'image/png' }), 'test.png');
  const up = await req('/api/admin/upload', { method: 'POST', body: form });
  check('image upload works', up.status === 200 && typeof up.json?.url === 'string' && up.json.url.startsWith('/uploads/'), JSON.stringify(up.json));
  if (up.json?.url) {
    const img = await req(up.json.url);
    check('uploaded image is served', img.status === 200);
  }
  const badForm = new FormData();
  badForm.append('image', new Blob(['hello'], { type: 'text/plain' }), 'evil.txt');
  const badUp = await req('/api/admin/upload', { method: 'POST', body: badForm });
  check('non-image upload rejected → 400', badUp.status === 400, `got ${badUp.status}`);

  // ---------- change-password (wrong current) ----------
  const badPw = await req('/api/auth/change-password', { method: 'POST', body: { currentPassword: 'nope-not-it-123', newPassword: 'NewPass12345' } });
  check('change-password with wrong current → 401', badPw.status === 401, `got ${badPw.status}`);

  // ---------- cleanup ----------
  for (const [entity, id] of created.reverse()) {
    const del = await req(`/api/admin/${entity}/${id}`, { method: 'DELETE' });
    check(`delete ${entity} #${id}`, del.status === 200, `got ${del.status}`);
  }
  // The written testimonial created above is in `created` too (via create()).
  const pubAfterCleanup = await req('/api/companies');
  check('test company gone from public API after delete', !(pubAfterCleanup.json || []).some((x) => x.name === 'Test Draft Co'));

  // ---------- logout ----------
  const logout = await req('/api/auth/logout', { method: 'POST' });
  check('logout works', logout.status === 200);
  cookie = '';
  const meAfter = await req('/api/auth/me');
  check('me after logout → 401', meAfter.status === 401);
  const noAuth = await req('/api/admin/companies');
  check('admin API without auth → 401', noAuth.status === 401);

  console.log(`\n==== ${pass} passed, ${fail} failed ====`);
  process.exit(fail ? 1 : 0);
}

main().catch((err) => {
  console.error('Test crashed:', err);
  process.exit(1);
});
