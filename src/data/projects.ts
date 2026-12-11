export type ProjectStatus = 'ongoing' | 'upcoming' | 'delivered';

export type Project = {
  id: string;
  title: string;
  companyId: 'skd-empire' | 'skd-propworld' | 'group';
  companyLabel: string;
  location: string;
  status: ProjectStatus;
  statusLabel: string;
  description: string;
  image: string;
  imagePosition?: string;
  imageCaption: string;
  /** Internal Next.js route or an external subsidiary URL. */
  href: string;
  external: boolean;
  featured: boolean;
  /** True only for cards that are real, verified projects. */
  real: boolean;
  demoNote?: string;
  facts?: { label: string; value: string }[];
  /** Approvals as claimed in the brochure (p. 11 badges). */
  approvals?: string;
  /** Amenity set as listed in the brochure (p. 13). */
  amenities?: string[];
};

/**
 * Group project portfolio. One source of truth for the homepage Featured
 * section and the /projects page.
 */
export const projects: Project[] = [
  {
    id: 'skd-anandvan',
    title: 'SKD Anandvan',
    companyId: 'skd-empire',
    companyLabel: 'SKD Empire',
    location: 'Anandpur, Dholera, Gujarat',
    status: 'ongoing',
    statusLabel: 'Open for Enquiry',
    description:
      'A 21.16-acre premium residential plotted township in Anandpur, Dholera — plots of 150, 200 & 250 sq yd, a 60 ft entry road, 40 ft avenue, and planned community amenities, 0.9 km from the Ahmedabad–Dholera Expressway.',
    image: '/images/Anandvan.png',
    imagePosition: 'object-[50%_18%]',
    imageCaption: "Artist's impression of the SKD Anandvan master plan — not to scale.",
    href: '/projects/skd-anandvan',
    external: false,
    featured: true,
    real: true,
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
  },
  {
    id: 'yeida-authority-plots',
    title: 'YEIDA Authority Residential Plots',
    companyId: 'skd-propworld',
    companyLabel: 'SKD Propworld',
    location: 'Yamuna Expressway (YEIDA)',
    status: 'ongoing',
    statusLabel: 'Launched · SKD Top Pick',
    description:
      'YEIDA (Yamuna Expressway Industrial Development Authority) offers authority-approved residential and industrial plots near the upcoming Noida International Airport, Film City, and major regional hubs.',
    image: '/images/YEIDA.png',
    imageCaption: 'Yamuna Expressway (YEIDA) corridor.',
    href: '/projects/yeida-authority-plots',
    external: false,
    featured: true,
    real: true,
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
  },
  {
    id: 'noida-commercial-facade',
    title: 'Noida Commercial Tower — Design Proposal',
    companyId: 'skd-propworld',
    companyLabel: 'SKD Propworld',
    location: 'Noida, Uttar Pradesh',
    status: 'upcoming',
    statusLabel: 'Upcoming Project',
    description:
      'Upcoming commercial facade & corporate tower proposal in Noida designed by Chhabra Architects — featuring double-height stone-framed glazing, cantilevered timber-soffit crown canopy, illuminated jaali core, and 30m/18m road frontage.',
    image: '/images/noida-commercial.jpg',
    imagePosition: 'object-[50%_25%]',
    imageCaption: 'Commercial facade design proposal — Noida (Nov 2026).',
    href: '/projects/noida-commercial',
    external: false,
    featured: true,
    real: true,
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
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
