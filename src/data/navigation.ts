export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  children?: { label: string; href: string; external?: boolean; note?: string }[];
};

/** "Explore Dholera" is an external link to the SKD Empire Dholera project page — verify the URL before launch. */
export const DHOLERA_URL = 'https://www.skdempire.in/projects/anandvan';

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  {
    label: 'Our Companies',
    href: '/companies',
    children: [
      { label: 'SKD Empire', href: 'https://www.skdempire.in', external: true },
      { label: 'SKD Propworld', href: 'https://www.skdpropworld.com', external: true },
      { label: 'All Companies', href: '/companies' },
    ],
  },
  {
    label: 'Projects',
    href: '/projects',
    children: [
      { label: 'All Projects', href: '/projects' },
      { label: 'SKD Anandvan', href: '/projects/skd-anandvan' },
      { label: 'Delivered Projects', href: '/delivered-projects' },
    ],
  },
  { label: 'Delivered Projects', href: '/delivered-projects' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Explore Dholera', href: DHOLERA_URL, external: true },
  { label: 'Contact', href: '/contact' },
];

export const site = {
  name: 'SKD Group',
  domain: 'skdindia.com',
  canonical: 'https://www.skdindia.com',
  tagline: 'Building Today. Shaping Tomorrow.',
  corporateHeadline: 'Building Trust. Shaping Tomorrow.',
  phone: '+91 90910 10909',
  phoneHref: 'tel:+919091010909',
  whatsapp: 'https://wa.me/919091010909',
  email: 'info@skdpropworld.com',
  office:
    '7th & 8th Floor, Kaisons Alpha Square, Alpha 1 Commercial Belt, Greater Noida, Uttar Pradesh 201308',
};
