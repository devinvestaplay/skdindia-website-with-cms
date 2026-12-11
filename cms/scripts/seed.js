/**
 * Seed the CMS: create the first admin user (from env ONLY) and insert the
 * current verified website content.
 *
 * Usage:
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='<strong password>' npm run seed
 *   (or set them in .env — the script reads .env too)
 *
 * Rules:
 * - Refuses to run with a missing or weak password. There is NO default
 *   admin / default password anywhere in this project.
 * - Seeds ONLY the content of the repo's src/data/ files, exactly as they
 *   are: SKD Empire, SKD Propworld; the three real projects (SKD Anandvan,
 *   YEIDA Authority Residential Plots, Noida Commercial Tower — all with
 *   internal detail-page links, no demonstration card); SKD Empire +
 *   SKD Propworld as collaborations (wordmarks); Er. Pawan Mishra +
 *   Mrs. Aarti Mishra (with her photo and biography from leadership.ts).
 * - Delivered projects and testimonials are intentionally NOT seeded —
 *   none are verified yet, and they must only be added when real, approved
 *   content exists. The repo's src/data/delivered-projects.json (YEIDA
 *   sector highlights) is local site data, not CMS content — it stays in
 *   the website and is not seeded here.
 * - Safe to re-run: existing slugs are skipped, the admin is created once.
 *
 * NOTE (2026-12-09): the repo's collaborations.ts lists the two group
 * companies, while the v2 notes and scripts/verify.mjs mention Omaxe +
 * Godrej Properties as confirmed collaborators. This seed follows the
 * repo's data files exactly. If Rohit confirms Omaxe/Godrej belong in the
 * marquee, add them in the admin panel (or restore them in the data file)
 * — do not silently swap the seed.
 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { pool } = require('../src/db');
const { hashPassword } = require('../src/auth');
const { passwordError, isEmail, slugify } = require('../src/validate');

const COMPANIES = [
  {
    name: 'SKD Empire',
    slug: 'skd-empire',
    legal_name: 'SKD Empire Developers LLP',
    type: 'development',
    tagline: 'Development',
    description:
      'The development arm of SKD Group. SKD Empire develops plotted townships and residential developments — including SKD Anandvan, a 21.16-acre premium plotted township at Anandpur, Dholera, Gujarat.',
    focus: [
      'Plotted township development',
      'Residential developments',
      'SKD Anandvan, Anandpur, Dholera',
    ],
    website_url: 'https://www.skdempire.in',
    website_label: 'skdempire.in',
    website_verified: 1,
    image_url: '/images/Anandvan.png',
    image_position: 'object-[50%_18%]',
    image_caption: "Artist's impression of the SKD Anandvan master plan — not to scale.",
    cta: 'Visit SKD Empire',
    status: 'published',
    verified: 1,
    sort_order: 1,
  },
  {
    name: 'SKD Propworld',
    slug: 'skd-propworld',
    legal_name: 'SKD Propworld Pvt. Ltd.',
    type: 'advisory',
    tagline: 'Property Advisory',
    description:
      'Established in 2011, SKD Propworld is the group’s property advisory and infrastructure consultancy — trusted real estate and infrastructure consultants for residential, commercial and industrial land, with verified plots near Jewar Airport & Film City and across the YEIDA and Greater Noida regions.',
    focus: [
      'Residential, commercial & industrial plots',
      'YEIDA & Greater Noida specialists',
      'Transparent documentation & registry support',
    ],
    website_url: 'https://www.skdpropworld.com',
    website_label: 'skdpropworld.com',
    website_verified: 0,
    image_url: '/images/company-propworld.jpg',
    image_position: null,
    image_caption: '',
    cta: 'Visit SKD Propworld',
    status: 'published',
    verified: 1,
    sort_order: 2,
  },
];

const PROJECTS = [
  {
    title: 'SKD Anandvan',
    slug: 'skd-anandvan',
    company_slug: 'skd-empire',
    location: 'Anandpur, Dholera, Gujarat',
    status: 'ongoing',
    status_label: 'Open for Enquiry',
    description:
      'A 21.16-acre premium residential plotted township in Anandpur, Dholera — plots of 150, 200 & 250 sq yd, a 60 ft entry road, 40 ft avenue, and planned community amenities, 0.9 km from the Ahmedabad–Dholera Expressway.',
    image_url: '/images/Anandvan.png',
    image_position: 'object-[50%_18%]',
    image_caption: "Artist's impression of the SKD Anandvan master plan — not to scale.",
    external_url: null,
    internal_href: '/projects/skd-anandvan',
    external_link: 0,
    facts: [
      { label: 'Land area', value: '21.16 acres' },
      { label: 'Plots (sq yd)', value: '150 / 200 / 250' },
      { label: 'Expressway', value: '0.9 km away' },
      { label: 'Survey Nos.', value: '41 & 48' },
    ],
    approvals: 'NA Approved · NOC Received · Clear Title',
    amenities: [
      'Clubhouse',
      'Swimming pool',
      'Gymnasium',
      'Temple',
      "Children's play area",
      'Central park',
      'Yoga & meditation',
      'Gated entrance & 24/7 security',
    ],
    featured: 1,
    featured_order: 1,
    is_demo: 0,
    published: 1,
    verified: 1,
  },
  {
    title: 'YEIDA Authority Residential Plots',
    slug: 'yeida-authority-plots',
    company_slug: 'skd-propworld',
    location: 'Yamuna Expressway (YEIDA)',
    status: 'ongoing',
    status_label: 'Launched · SKD Top Pick',
    description:
      'YEIDA (Yamuna Expressway Industrial Development Authority) offers authority-approved residential and industrial plots near the upcoming Noida International Airport, Film City, and major regional hubs.',
    image_url: '/images/YEIDA.png',
    image_position: null,
    image_caption: 'Yamuna Expressway (YEIDA) corridor.',
    external_url: null,
    internal_href: '/projects/yeida-authority-plots',
    external_link: 0,
    facts: [
      { label: 'Starting from', value: '₹1.9 Crore*' },
      { label: 'Property Type', value: 'Plot' },
      { label: 'Reg. Type', value: 'Unregistered' },
      { label: 'Approval', value: 'Authority Approved' },
    ],
    approvals: 'Authority Approved · Trending · SKD Top Pick',
    amenities: [
      'Noida International Airport',
      'International Film City',
      'Industrial Hub',
      'Sports City',
      'Educational Hub',
    ],
    featured: 1,
    featured_order: 2,
    is_demo: 0,
    published: 1,
    verified: 1,
  },
  {
    title: 'Noida Commercial Tower — Design Proposal',
    slug: 'noida-commercial-facade',
    company_slug: 'skd-propworld',
    location: 'Noida, Uttar Pradesh',
    status: 'upcoming',
    status_label: 'Upcoming Project',
    description:
      'Upcoming commercial facade & corporate tower proposal in Noida designed by Chhabra Architects — featuring double-height stone-framed glazing, cantilevered timber-soffit crown canopy, illuminated jaali core, and 30m/18m road frontage.',
    image_url: '/images/noida-commercial.jpg',
    image_position: 'object-[50%_25%]',
    image_caption: 'Commercial facade design proposal — Noida (Nov 2026).',
    external_url: null,
    internal_href: '/projects/noida-commercial',
    external_link: 0,
    facts: [
      { label: 'Project Type', value: 'Commercial' },
      { label: 'Scope', value: 'Facade Design' },
      { label: 'Location', value: 'Noida' },
      { label: 'Proposal Date', value: '4 Nov 2026' },
    ],
    approvals: 'Design Proposal · Chhabra Architects · 30m & 18m Wide Road Access',
    amenities: [
      'Cantilevered timber-soffit roof canopy',
      'Illuminated perforated jaali core',
      'Dedicated basement ramp & parking',
      'Security cabin & meter room',
      'Double-height structural glass facade',
    ],
    featured: 1,
    featured_order: 3,
    is_demo: 0,
    published: 1,
    verified: 1,
  },
];

const COLLABORATIONS = [
  { org_name: 'SKD Empire', slug: 'skd-empire', wordmark: 1, verified: 1, approved: 1, sort_order: 1, published: 1, note: null },
  { org_name: 'SKD Propworld', slug: 'skd-propworld', wordmark: 1, verified: 1, approved: 1, sort_order: 2, published: 1, note: null },
];

const LEADERS = [
  {
    name: 'Er. Pawan Mishra',
    slug: 'pawan-mishra',
    role: 'chairman',
    designation: 'Founder & Chairman, SKD Group',
    photo_url: '/images/founder-pawan-mishra.jpg',
    message:
      'Real estate is not simply about land, buildings or transactions. It is about trust, aspirations, opportunities and the future we create together. At SKD Group, our vision is to connect people with meaningful real estate opportunities through knowledge, transparency and professional commitment.',
    bio: 'Er. Pawan Mishra is a real estate entrepreneur and investment consultant with over 15 years of experience. He founded SKD Propworld Pvt. Ltd. in 2011 and leads SKD Group with a focus on property advisory, strategic land opportunities and infrastructure-led development in Dholera and YEIDA.',
    quote_note: 'From the founder’s message in the SKD Anandvan brochure.',
    areas: [
      'Dholera SIR, Gujarat',
      'YEIDA & Yamuna Expressway',
      'Residential, industrial & commercial land',
      'Land acquisition & investment advice',
    ],
    sort_order: 1,
    published: 1,
    verified: 1,
  },
  {
    name: 'Mrs. Aarti Mishra',
    slug: 'aarti-mishra',
    role: 'director',
    designation: 'Director',
    photo_url: '/images/founder.png',
    message: null,
    bio: [
      'Mrs. Aarti Mishra, the esteemed Director of SKD Propworld Pvt. Ltd., embodies the core values of trust, transparency, and excellence that define the company. As the wife of Managing Director Mr. Pawan Mishra, she brings a balanced perspective and unwavering support to the leadership team, contributing to the company’s continued growth and success.',
      'Her focus on fostering strong relationships, promoting ethical practices, and upholding the company’s vision has been instrumental in shaping SKD Propworld’s reputation as a trusted name in real estate. Through her dedication and strategic guidance, she ensures that the organization remains committed to delivering exceptional solutions to its clients.',
      'With her strong leadership and vision, Mrs. Aarti Mishra continues to play a pivotal role in driving SKD Propworld Pvt. Ltd. to new heights across Delhi NCR and beyond.',
    ].join('\n\n'),
    quote_note: 'Named in the SKD Anandvan brochure (p. 2).',
    areas: [],
    sort_order: 2,
    published: 1,
    verified: 1,
  },
];

async function main() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  const name = (process.env.ADMIN_NAME || 'SKD Admin').trim();

  if (!email || !isEmail(email)) {
    console.error('SEED REFUSED: set a valid ADMIN_EMAIL (your own email address).');
    process.exit(1);
  }
  const pwErr = passwordError(password);
  if (pwErr) {
    console.error(`SEED REFUSED: ${pwErr}`);
    process.exit(1);
  }
  if (password.toLowerCase().includes(email.split('@')[0]) && email.split('@')[0].length >= 4) {
    console.error('SEED REFUSED: password must not contain your email name.');
    process.exit(1);
  }

  // Admin user (create once).
  const [existing] = await pool.query('SELECT id FROM admins WHERE email = ?', [email]);
  if (existing.length) {
    console.log(`  admin ${email} already exists — keeping the existing password.`);
  } else {
    const hash = await hashPassword(password);
    await pool.query(
      'INSERT INTO admins (email, password_hash, name, role) VALUES (?, ?, ?, ?)',
      [email, hash, name, 'admin'],
    );
    console.log(`  admin created: ${email}`);
  }

  // Companies.
  const companyIds = {};
  for (const c of COMPANIES) {
    const [rows] = await pool.query('SELECT id FROM companies WHERE slug = ?', [c.slug]);
    if (rows.length) {
      companyIds[c.slug] = rows[0].id;
      console.log(`  company ${c.slug} already exists — skipped.`);
      continue;
    }
    const [r] = await pool.query(
      `INSERT INTO companies (name, slug, legal_name, type, tagline, description, focus_json,
        website_url, website_label, website_verified, image_url, image_position, image_caption, cta,
        status, verified, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [c.name, c.slug, c.legal_name, c.type, c.tagline, c.description, JSON.stringify(c.focus),
       c.website_url, c.website_label, c.website_verified, c.image_url, c.image_position, c.image_caption, c.cta,
       c.status, c.verified, c.sort_order],
    );
    companyIds[c.slug] = r.insertId;
    console.log(`  company seeded: ${c.name}`);
  }

  // Projects.
  for (const p of PROJECTS) {
    const [rows] = await pool.query('SELECT id FROM projects WHERE slug = ?', [p.slug]);
    if (rows.length) {
      console.log(`  project ${p.slug} already exists — skipped.`);
      continue;
    }
    await pool.query(
      `INSERT INTO projects (title, slug, company_id, location, status, status_label,
        description, image_url, image_caption, image_position, external_url, internal_href, external_link,
        facts_json, approvals, amenities_json, featured, featured_order, is_demo,
        demo_note, published, verified)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [p.title, p.slug, companyIds[p.company_slug] || null, p.location, p.status, p.status_label,
       p.description, p.image_url, p.image_caption, p.image_position, p.external_url, p.internal_href, p.external_link,
       JSON.stringify(p.facts), p.approvals, JSON.stringify(p.amenities),
       p.featured, p.featured_order, p.is_demo, p.demo_note || null, p.published, p.verified],
    );
    console.log(`  project seeded: ${p.title}`);
  }

  // Collaborations.
  for (const c of COLLABORATIONS) {
    const [rows] = await pool.query('SELECT id FROM collaborations WHERE slug = ?', [c.slug]);
    if (rows.length) {
      console.log(`  collaboration ${c.slug} already exists — skipped.`);
      continue;
    }
    await pool.query(
      `INSERT INTO collaborations (org_name, slug, wordmark, verified, approved, sort_order, published, note)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [c.org_name, c.slug, c.wordmark, c.verified, c.approved, c.sort_order, c.published, c.note],
    );
    console.log(`  collaboration seeded: ${c.org_name}`);
  }

  // Leaders.
  for (const l of LEADERS) {
    const [rows] = await pool.query('SELECT id FROM leaders WHERE slug = ?', [l.slug]);
    if (rows.length) {
      console.log(`  leader ${l.slug} already exists — skipped.`);
      continue;
    }
    await pool.query(
      `INSERT INTO leaders (name, slug, role, designation, photo_url, message, bio, quote_note, areas_json, sort_order, published, verified)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [l.name, l.slug, l.role, l.designation, l.photo_url, l.message, l.bio, l.quote_note,
       JSON.stringify(l.areas), l.sort_order, l.published, l.verified],
    );
    console.log(`  leader seeded: ${l.name}`);
  }

  console.log('Seed complete. Delivered projects and testimonials were intentionally NOT seeded (none verified yet).');
  await pool.end();
}

main().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
