export type Company = {
  id: string;
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  focus: string[];
  website: string;
  websiteLabel: string;
  websiteVerified: boolean;
  image: string;
  imagePosition?: string;
  imageCaption: string;
  cta: string;
};

/**
 * Group companies — ONLY verified companies are listed here.
 * Source: SKD Anandvan brochure (pp. 2, 14) + Rohit's confirmations (2026-12-05).
 * Add new companies by appending to this array; the homepage Companies
 * section and /companies page render from it with no code changes.
 */
export const companies: Company[] = [
  {
    id: 'skd-empire',
    name: 'SKD Empire',
    legalName: 'SKD Empire Developers LLP',
    tagline: 'Development',
    description:
      'The development arm of SKD Group. SKD Empire develops plotted townships and residential developments — including SKD Anandvan, a 21.16-acre premium plotted township at Anandpur, Dholera, Gujarat.',
    focus: [
      'Plotted township development',
      'Residential developments',
      'SKD Anandvan, Anandpur, Dholera',
    ],
    website: 'https://www.skdempire.in',
    websiteLabel: 'skdempire.in',
    websiteVerified: true,
    image: '/images/Anandvan.png',
    imagePosition: 'object-[50%_18%]',
    imageCaption: "Artist's impression of the SKD Anandvan master plan — not to scale.",
    cta: 'Visit SKD Empire',
  },
  {
    id: 'skd-propworld',
    name: 'SKD Propworld',
    legalName: 'SKD Propworld Pvt. Ltd.',
    tagline: 'Property Advisory',
    description:
      'Established in 2011, SKD Propworld is the group\u2019s property advisory and infrastructure consultancy — trusted real estate and infrastructure consultants for residential, commercial and industrial land, with verified plots near Jewar Airport & Film City and across the YEIDA and Greater Noida regions.',
    focus: [
      'Residential, commercial & industrial plots',
      'YEIDA & Greater Noida specialists',
      'Transparent documentation & registry support',
    ],
    website: 'https://www.skdpropworld.com',
    websiteLabel: 'skdpropworld.com',
    websiteVerified: false,
    image: '/images/company-propworld.jpg',
    imageCaption: '',
    cta: 'Visit SKD Propworld',
  },
];
