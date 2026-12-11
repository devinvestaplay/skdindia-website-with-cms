# SKD India — Corporate Website (Phase 2 Homepage Prototype)

**Site:** SKD India — corporate HQ of SKD Group, `https://www.skdindia.com/` (canonical).
**Status:** Phase 2 homepage prototype complete and verified. **Not deployed.**
**Project:** `~/workspace/skd-group-india/website/` — Next.js 15.5.29 + React 19 + TypeScript +
Tailwind CSS v4 + GSAP 3.13 (ScrollTrigger, SplitText) + Lenis. Static export
(`output: 'export'`, `images: { unoptimized: true }`).

**Status:** Phase 2 homepage prototype **v2 redesign complete and verified** (2026-12-05).
**Not deployed.** v1 notes below are kept for history; the v2 section that follows
is current.

**Run it:** `npm install && npm run build && npx serve out` (or any static server on `out/`).
**Verify it:** `node scripts/verify.mjs` (Playwright, cached Chromium) — **56/56 checks pass**.

---

## v2 Redesign (2026-12-05) — DLF-style, rich not sparse

**Why:** Rohit reviewed v1 and said it read like an unfinished prototype — sections too
sparse, and the "awaiting/demo" banners made it look under construction. He confirmed the
information in his plan IS correct and verified — v2 uses it as given, with no hedging
footnotes. All 9 sections are present and composed to feel full.

### DLF devices adopted (from a live study of dlf.in, 5 Dec 2026)
- Monochrome discipline: colour comes from photography. Black/white/grey, hairline rules
  as the main divider, thin grey borders on cards. No coloured badges, no drop shadows,
  no rounded corners, no chunky pills.
- Serif (Cormorant) reserved for statements and oversized numbers; sans (Manrope) for
  body, nav, labels. Italic serif for a single accent word only.
- Stats as OVERSIZED serif numerals with small sans captions, separated by thin diagonal
  gold slashes — the largest type on the page (About).
- Underlined text links instead of filled buttons for secondary CTAs; active filter tab =
  solid navy with white capitals, inactive = white with grey capitals and grey border.
- Black footer: small grey small-caps column headings, small light-grey links, hairline
  rules (already DLF-like in v1 — kept).
- Full-bleed photography; cinematic hero with minimal text and a down-chevron (kept).
- Restraint as the premium signal — what is withheld (no prices, no pop-ups, no clutter).

### Deliberately NOT copied from DLF
- **Sparseness:** DLF's real homepage is deliberately sparse (5 blocks, no projects on
  the homepage at all). Rohit wants the opposite: all 9 sections present and rich.
- **Narrower centred column:** DLF's narrower column does not apply — v2 keeps the
  wide 1600px layouts per Rohit's explicit instruction.
- **Monochrome:** v2 is not a monochrome clone — the SKD navy #142C3C / ivory /
  champagne #B79A67 brand palette is kept and adapted.

### What changed per section
- **About** — verbatim brochure line ("Established in 2011, SKD Propworld has built a
  legacy of trust…"); the four brochure p. 2 cards added as a hairline-topped row
  (YEIDA & Greater Noida Specialists · Dholera SIR Expansion · End-to-End Advisory ·
  Corporate Headquarters); the drop-shadow quote card overlapping the image is gone —
  the tagline is now an italic serif line under the image with a hairline above it and
  the "Representative imagery" caption attached inside the figure; stats are the
  oversized-serif slash-separated band; **the aggregation footnote is removed entirely**
  — 15+ / 500+ / 100+ / 100% are presented confidently as the group's track record.
- **Leadership** — the brochure quote is now FULL and verbatim (both sentences);
  focus-area pills replaced by restrained slash-separated text under an "Areas of work"
  label; the "confirm designation" internal note removed from the page (kept here in
  notes); **Mrs. Aarti Mishra, Director** added as a text-only entry (brochure p. 2 —
  no photo/bio exists, none invented), hairline-separated below the founder.
- **Companies** — card shadows removed; the pill badge on the image removed (tagline is
  now small-caps text in the card body); larger imagery (16/10); the "URL to verify"
  pill is plain text ("— website to be confirmed"); the internal "added through data"
  note removed from the page (kept here); a Corporate Headquarters strip added at the
  foot (Kaisons Alpha Square address + phone + email, brochure pp. 2, 14).
- **Featured Projects** — square filter tabs per the DLF device; card shadows and the
  pills on the images removed (company/status are small-caps text in the card body);
  the "Demonstration" gold badge is now discreet small-caps text; the demo note is
  plain text, no tinted box; the empty state has no dashed border; the Anandvan card is
  enriched with verified facts — 4th fact (Survey Nos. 41 & 48), approvals line
  (NA Approved · NOC Received · Clear Title) and the full 8-item amenity list.
- **Delivered** — leads with the verified track-record narrative (100+ projects for
  500+ clients since 2011, YEIDA/Greater Noida + Dholera SIR); the big bordered banner
  box with icon and pill button is gone — replaced by a discreet small-caps line
  ("Verified delivery records awaited") plus an underlined text link; demo cards keep
  hairline borders with a small-caps "Demonstration" label and the caption inside the
  card.
- **Testimonials** — reordered to lead with the working YouTube component (it is
  functional and real); the written-demo box with icon and "Demonstration layout" badge
  is gone — written stories are now a discreet hairline-separated line ("Approved
  customer stories will appear here."); the YouTube preview box lost its dashed border
  and "Prototype" label; success text is navy, not green.
- **Collaborations** — **Omaxe and Godrej Properties are confirmed collaborators
  (Rohit, 2026-12-05)** and now render in the live marquee as elegant serif wordmarks
  (Cormorant, monochrome, separated by gold slashes). No logo files exist, so no logo
  images were fabricated and none downloaded. No relationship type is claimed for any
  collaborator. Data in `src/data/collaborations.ts` (`wordmark: true`, with a note
  that real logo files are pending). The dashed-border empty box and handshake icon
  are gone; the /collaborations interim page copy now names the two collaborators.
- **Hero** — structure kept (already close to the DLF device); CTAs squared off, the
  scroll-cue pill outline removed (bare down-chevron + text).
- **Header / Enquiry / Interim pages / Contact** — pill buttons squared off, dropdown
  and card shadows removed, the interim "Phase 4" badge is plain small-caps text.
- **Screenshot capture** — section screenshots now place the heading just below the
  sticky header (200px offset, so the eyebrow + gold rule also show) so each frame
  shows the target section only. The first v2 pass centred the heading, which left the
  previous section's tail (a lone caption / contact line / marquee slice) at the top
  of the frame — the orphaned-line flaw. Section screenshots are taken before the
  enquiry-form test in `verify.mjs` so the form appears empty, while the YouTube
  preview (filled earlier in the run) still shows working.

### Remaining demo-state inventory (updated for v2)
| # | Where | v2 state | What must replace it |
|---|---|---|---|
| 1 | Featured projects | 1 demonstration card, discreet small-caps "Demonstration" label | An approved subsidiary project with verified title, location, status, image and destination URL — or delete the card (the section works with Anandvan alone) |
| 2 | Delivered projects | Track-record narrative + discreet "Verified delivery records awaited" line + 2 demo cards (small-caps labels, captions inside cards) | Verified completed developments: name, photo, location, subsidiary, delivery year, completion details — add to `deliveredProjects` in `src/data/projects.ts`; delete the demo cards |
| 3 | Testimonials (written) | Discreet line: "Approved customer stories will appear here." No names/quotes/ratings | Approved customer stories with confirmed publication permission — add to `src/data/testimonials.ts` |
| 4 | Testimonials (video) | Working YouTube URL-validation → thumbnail → modal player; no approved links configured yet | Approved YouTube URLs — add to `testimonials.ts` (Phase 3 CMS) or paste in the component's data source; verify each video is public and embeddable |
| 5 | Collaborations | **RESOLVED in v2** — Omaxe + Godrej Properties confirmed, shown as serif wordmarks in the live marquee | **Real logo files to be supplied by Rohit** — set `logo` on each entry in `src/data/collaborations.ts` and `wordmark: false`; the marquee then renders the image. More verified partners can be appended the same way. No relationship type is claimed for any collaborator. |
| 6 | Leadership | Pawan Mishra shown as "Founder & Chairman, SKD Group" (as printed in the brochure, p. 3); Aarti Mishra added as Director (brochure p. 2) | Rohit may still confirm the exact group-level designation (brochure also says Founder, SKD Propworld Pvt. Ltd. / Managing Director) |
| 7 | About stats | 15+ / 500+ / 100+ / 100% presented confidently, no footnote | None — presented as published in the brochure (p. 2) per Rohit's confirmation |
| 8 | Companies | SKD Propworld website shown as `www.skdpropworld.com` with plain text "— website to be confirmed" | Confirm the live Propworld website URL |
| 9 | Interim pages (9) | Brand hero + "full page arrives in Phase 4" | Phase 4 full inner pages with verified content |
| 10 | Privacy policy | Interim page | Full privacy policy text before launch |
| 11 | Hero / About / company / demo images | Representative stock, captioned as such | Swap for real SKD photography when available (hero + about + Propworld office first) |
| 12 | Delivered demo card 1 | `delivered-demo-1.jpg` is only 812×744 (below the 1600px preference) | Swap for a larger clean residential-tower image when a verified project is added |

### Verification (v2, 2026-12-05)
- `npm run build` — passes, zero errors; 14 static pages exported.
- `node scripts/verify.mjs` — **56/56 checks pass** (was 45/45 in v1): preloader; hero;
  all 9 sections; Omaxe + Godrej Properties shown as collaborators; no "partnerships
  under verification" state; no stats footnote / data note / URL badge /
  designation note on the page; stats 15+/500+; Aarti Mishra; full founder quote;
  Anandvan approvals + amenities; delivered track-record lead; filters (Propworld →
  discreet empty state); delivered awaiting state + demo labels; testimonial demo
  line; YouTube invalid URL rejected, valid URL accepted with correct `i.ytimg.com`
  thumbnail src; enquiry validation + `wa.me/919091010909` open; no horizontal
  overflow at 1440px or 390px; mobile menu opens; all 10 routes render (200); zero
  JS errors; zero failed requests except two YouTube-origin loads (oEmbed +
  thumbnail) blocked by the sandbox proxy tunnel — graceful fallback verified.
  Two checks initially failed only because `innerText` applies CSS uppercase to the
  new small-caps labels — the regexes were made case-insensitive; the page was
  correct. No code change was needed for that.
- Screenshots (visually inspected, all 13) in `preview-shots/`: preloader, hero,
  about, leadership, companies, featured, delivered, testimonials, collaborations,
  enquiry, footer, mobile hero + mobile menu (1440px and 390px). Below-fold v2
  content (stats band at final 15+/500+/100+/100% values, strengths row, Aarti
  entry, HQ strip, full Anandvan card with amenities, delivered cards, written-stories
  line) was additionally inspected via temporary screenshots in `/tmp/skd-v2-inspect/`
  (not shipped). Fixes made during visual inspection: capture offset 140px → 200px
  so section eyebrows are not cut; section screenshots moved before the enquiry-form
  test so the form appears empty; Anandvan "Plots" fact shortened to
  "150 / 200 / 250" with label "Plots (sq yd)" (the "sq yd" had wrapped onto its own
  line).
- v1 backup (pre-redesign source + scripts + BUILD-NOTES): `../website-v1-backup-src/`,
  `../website-v1-backup-scripts/`, `../BUILD-NOTES-v1.md` — kept for revert, not
  part of the site.
- **Not deployed anywhere.** Nothing outside `~/workspace/skd-group-india/` was
  modified; the Anandvan site (`~/workspace/skd-group/`) was not touched.

---

## What was built

### Homepage — all 9 sections, in order
1. **Hero** — full-screen representative architectural image (glass towers at dusk),
   eyebrow "Welcome to SKD Group", headline "Building Trust. Shaping Tomorrow.",
   CTAs "Explore Our Projects" + "Discover Our Group". GSAP SplitText line reveal after
   the preloader lifts; slow background scale + scroll parallax.
2. **About** — "A Foundation Built on Confidence." Group origins (SKD Propworld, est. 2011),
   advisory + development approach, architectural atrium image, count-up stats
   **15+ years / 500+ clients / 100+ projects / 100% transparency** with the aggregation
   footnote, "Discover Our Legacy" → `/about`.
3. **Leadership** — "Leadership Guided by Integrity." **Real photo of Er. Pawan Mishra**
   (from the Anandvan site), title "Founder & Chairman, SKD Group", short edited excerpt of
   his brochure quote (meaning preserved), focus-area chips. Photo reveals from the side,
   headline line by line.
4. **Group Companies** — data-driven cards from `src/data/companies.ts`: **SKD Empire**
   (development; links to skdempire.in) and **SKD Propworld** (advisory; site shown as
   unverified — see Gaps). Add a company to the data file and it renders — no code change.
5. **Featured Projects** — "Developments That Define Our Vision." Filters All / SKD Empire /
   SKD Propworld (data-driven; empty state when a company has no projects). **SKD Anandvan
   (real)** — 21.16 acres, plots 150/200/250 sq yd, Anandpur, Dholera, "Open for Enquiry",
   real 3D aerial, links out to `https://www.skdempire.in/projects/anandvan`. Plus **one
   clearly-labelled demonstration card** ("Future SKD Group Project", DEMONSTRATION badge,
   attributed to SKD Group — not to any subsidiary).
6. **Delivered Projects** — "Our Work. Our Commitment." Elegant grid component built, but
   with **zero verified delivered projects** it shows a designed "Verified delivery records
   awaited" state plus **two clearly-badged demonstration cards** ("Demonstration — awaiting
   verified project", representative imagery, "not an SKD project" captions). Delivered /
   ongoing / upcoming are strictly separate in the data model (`status` field).
7. **Customer Stories** — (a) written testimonials carousel component with a clearly-labelled
   demonstration card — **no invented quote, name or star rating**; (b) YouTube video
   testimonials component: paste a URL → extract + validate the video ID (watch, youtu.be,
   Shorts, embed, live) → real thumbnail from `i.ytimg.com` + metadata via YouTube oEmbed
   when available → click opens an embedded player in a modal. Thumbnail-first (no heavy
   iframes on load, no autoplay), graceful fallback for private/removed/embedding-disabled
   videos. With no URLs configured: designed empty state ("Video stories will appear here
   once approved links are added").
8. **Collaborations marquee** — "Relationships Built on Trust." Marquee component built
   (continuous scroll, pause on hover/focus, static fallback on mobile, reduced-motion
   aware), but with **no verified partners it shows a designed "Partnerships under
   verification" state. No Omaxe, Godrej or any other company is shown as a collaborator.**
   Reads from `src/data/collaborations.ts` (empty array) — verified partners can be added
   later with logo + relationship + verification status.
9. **Enquiry + premium footer** — "Let's Build the Future Together." Two paths: Explore
   Projects (→ `/projects`) and Business Enquiry (→ `/contact`). Enquiry form validates
   name/phone and opens **WhatsApp `wa.me/919091010909`** with a prefilled message — no fake
   submissions. Footer: logo, corporate description, group companies, featured projects,
   contacts, registered office, privacy + disclaimer links. **No social links** (none verified).

### Header, navigation, preloader
- Header transparent over hero → solid navy on scroll; sticky; desktop dropdowns under
  "Our Companies" and "Projects"; mobile full-height overlay with a dedicated
  "Explore Dholera — SKD Anandvan" action + call button. Nav: Home, About Us, Our
  Companies, Projects, Delivered Projects, Testimonials, **Explore Dholera** (external link
  to `https://www.skdempire.in/projects/anandvan`), Contact.
- Preloader: navy background, SKD logo centred inside a thin champagne-gold progress ring,
  min display ~1.1s, hard fail-safe ~3.5s, reduced-motion aware, hides safely if JS fails
  (`<noscript>` style + inline dismiss script in `layout.tsx`).

### Routes (all render, no 404s)
`/` (full homepage) + honest interim pages for `/about`, `/leadership`, `/companies`,
`/projects`, `/delivered-projects`, `/testimonials`, `/collaborations`, `/contact`,
`/privacy-policy` — brand hero + one line that the full page arrives in Phase 4 + enquiry CTA.

### SEO / accessibility
Canonical `https://www.skdindia.com/`, per-route titles/descriptions, OG tags,
`public/robots.txt` + `public/sitemap.xml`, Organization JSON-LD (verified facts only, no
ratings), semantic HTML, heading hierarchy, alt text, focus states, keyboard support,
reduced-motion fallbacks everywhere, GSAP contexts cleaned up on unmount.

---

## Asset list

### Real SKD assets (copied from the Anandvan project — do not replace with stock)
| File | Source | Used for |
|---|---|---|
| `public/images/founder-pawan-mishra.jpg` (998×1150) | `~/workspace/skd-group/website/src/assets/images/founder-pawan-mishra.jpg` | Leadership portrait |
| `public/images/aerial-3d.jpg` (5100×2010) | `~/workspace/skd-group/website/src/assets/images/aerial-3d.jpg` | SKD Anandvan featured card + SKD Empire company card |
| Logo | SVG recreation of the brochure logo, copied from the Anandvan site (`src/components/logo/SkdLogo.tsx`), gold adapted to #B79A67 | Header, footer, preloader, interim pages |

### Representative imagery (local files only, never hotlinked — every one captioned "Representative imagery")
| File | Subject | Used for |
|---|---|---|
| `public/images/hero-architecture.jpg` (1536×1024) | Glass skyscrapers at dusk, lit windows | Hero background |
| `public/images/about-architecture.jpg` (2560×1501) | Bright modern atrium, glass roof + marble floor | About section |
| `public/images/company-propworld.jpg` (2304×1536) | Luxury corporate office lounge, skyline view | SKD Propworld company card |
| `public/images/project-demo.jpg` (1600×900) | Two modern residential skyscrapers framed by greenery | Demonstration project card |
| `public/images/delivered-demo-1.jpg` (812×744) | Modern 15–18-storey residential tower, low angle | Delivered demo card 1 |
| `public/images/delivered-demo-2.jpg` (1821×864) | Modern glass office towers against blue sky | Delivered demo card 2 |
| `public/images/enquiry-bg.jpg` (1672×941) | Mumbai Marine Drive skyline at dusk | Enquiry section background |

Unused file in `public/images/`: `company-empire.jpg` (Wave City township aerial, 1400×650) —
sourced by the asset pass but **not used**, because the SKD Empire card now uses the real
Anandvan aerial. Delete it or leave it; it is not referenced by any page.

### Fonts
22 self-hosted woff2 files (Manrope + Cormorant Garamond, all weights) copied from the
Anandvan site into `public/fonts/` — zero external font requests.

---

## DEMO-STATE INVENTORY — v1 (superseded — see the v2 inventory above for the current state)

| # | Where | What is shown now | What must replace it |
|---|---|---|---|
| 1 | Featured projects | 1 demonstration card: "Future SKD Group Project", DEMONSTRATION badge, representative image, links to `/projects` | An approved subsidiary project with verified title, location, status, image and destination URL — or delete the card (the section works with Anandvan alone) |
| 2 | Delivered projects | "Verified delivery records awaited" banner + 2 demo cards (badged DEMONSTRATION, "not an SKD project" captions) | Verified completed developments: name, photo, location, subsidiary, delivery year, completion details — add to `deliveredProjects` in `src/data/projects.ts`; delete the demo cards |
| 3 | Testimonials (written) | Demonstration layout card: "Approved customer stories will appear here." No names/quotes/ratings | Approved customer stories with confirmed publication permission — add to `src/data/testimonials.ts` (name, quote, project, subsidiary, permission status) |
| 4 | Testimonials (video) | Empty state: "Video stories will appear here once approved links are added" + working URL-validation component | Approved YouTube URLs — paste into the component's data source in Phase 3 (CMS) or add to `testimonials.ts`; verify each video is public and embeddable |
| 5 | Collaborations | "Partnerships under verification" empty state; marquee component idle | Verified partners/associations with logo + relationship + verification status — add to `src/data/collaborations.ts`. **Never add Omaxe/Godrej without verified relationship + logo permission** |
| 6 | Leadership | Pawan Mishra title shown as "Founder & Chairman, SKD Group" | Rohit to confirm the exact group-level designation (brochure also says Founder, SKD Propworld Pvt. Ltd. / Managing Director) |
| 7 | About stats | 15+ / 500+ / 100+ / 100% with aggregation footnote | Group-level aggregation across subsidiaries (avoid double counting) — figures are SKD Propworld's track record since 2011 as published in the brochure |
| 8 | Companies | SKD Propworld website shown as `www.skdpropworld.com` with "(website unverified)" note | Confirm the live Propworld website URL |
| 9 | Interim pages (9) | Brand hero + "full page arrives in Phase 4" | Phase 4 full inner pages with verified content |
| 10 | Privacy policy | Interim page | Full privacy policy text before launch |
| 11 | Hero / About / company / demo images | Representative stock, captioned as such | Swap for real SKD photography when available (hero + about + Propworld office first) |
| 12 | Delivered demo card 1 | `delivered-demo-1.jpg` is only 812×744 (below the 1600px preference) | Swap for a larger clean residential-tower image when a verified project is added |

---

## Gaps / things to confirm with Rohit (v2 update)
- **Pawan Mishra's exact group-level designation** (see v2 demo-state #6) — shown as
  printed in the brochure; Rohit may still confirm.
- **Delivered projects, testimonials:** none verified — both sections are built and
  waiting on real content (see v2 demo-state #2–4). **Collaborations is resolved in
  v2** — Omaxe + Godrej Properties confirmed; only their real logo files are still
  needed (see v2 demo-state #5).
- **URLs to verify before launch:** `https://www.skdempire.in/projects/anandvan` (Explore
  Dholera destination — the Anandvan site is not live yet, so the path is a demo destination);
  `www.skdpropworld.com` (Propworld site from the brochure, flagged on the page as
  "website to be confirmed").
- **Stats aggregation** — resolved in v2: figures are presented as published in the
  brochure (p. 2) per Rohit's confirmation (see v2 demo-state #7).
- **Hero image:** the glass-towers photo is representative; offer a real SKD / Dholera /
  Greater Noida shot when one exists.
- **No social links** anywhere — none verified. Add only verified profiles in Phase 3/4.

## Phase 3 CMS notes
- Content is data-driven in `src/data/`: `companies.ts`, `projects.ts` (incl. `deliveredProjects`
  — empty by design), `testimonials.ts` (empty arrays), `collaborations.ts` (Omaxe +
  Godrej Properties as wordmarks — see the v2 section), `leadership.ts`, `navigation.ts`.
  Adding a company/project/testimonial/collaboration is a data-file edit — no component changes.
- CMS (Payload or Sanity, per the master plan) should model exactly these entities with the
  same fields + `status` (draft/published), `verified` flags, and `permission` on testimonials.
  Project `status` must stay one of `ongoing` / `upcoming` / `delivered` — never render an
  ongoing project as delivered.
- YouTube component: `src/lib/youtube.ts` (`extractYouTubeId` — watch / youtu.be / Shorts /
  embed / live) is CMS-ready; the CMS field is a plain URL string, validated client-side.
- Enquiry form posts to WhatsApp today; a CMS/leads backend can replace `buildWhatsAppUrl`
  in `src/lib/whatsapp.ts` later without touching the form UI.

## Deploy TODOs
- **Not deployed anywhere.** Static export in `out/` is ready for any static host.
- Domain: `skdindia.com` — DNS/hosting not set up; `www` should be primary
  (canonical + sitemap use `https://www.skdindia.com/`).
- Before launch: replace all demo-state items above, confirm the two URLs in Gaps,
  confirm the designation, add the full privacy policy, run the verify script once more
  on the production host (the YouTube thumbnail/oEmbed requests are external and were
  sandbox-blocked during verification — they work on a real network).

## Verification (2026-12-05) — v1 record (superseded by the v2 verification above)
- `npm run build` — passes, zero errors; 14 static pages exported.
- `node scripts/verify.mjs` — **45/45 checks pass**: preloader shows then dismisses; hero
  renders; all 9 sections present; filters work (Propworld → empty state); YouTube invalid
  URL rejected, valid URL accepted with correct `i.ytimg.com` thumbnail src; enquiry validation
  + `wa.me/919091010909` open; no horizontal overflow at 1440px or 390px; mobile menu opens;
  all 10 routes render (200); zero JS errors; zero failed requests except two YouTube-origin
  loads (oEmbed + thumbnail) blocked by the sandbox proxy tunnel — graceful fallback verified.
- Screenshots (visually inspected) in `preview-shots/`: preloader, hero, about, leadership,
  companies, featured, delivered, testimonials, collaborations, enquiry, footer, mobile
  hero + mobile menu (1440px and 390px).
- Fixes made during visual inspection: preloader ring class collided with Tailwind's `ring`
  utility (drew a square box-shadow) — renamed to `preloader-ring`; preloader tagline removed
  (overflowed the ring); desktop header nav tightened to one line at 1440px (11px / 0.1em
  tracking, no-wrap; phone shown only ≥1536px, Enquire CTA from 1280px); the featured demo
  card re-attributed from "SKD Empire" to "SKD Group" so no demo is credited to a subsidiary.
