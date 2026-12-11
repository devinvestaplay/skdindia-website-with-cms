export type Leader = {
  id: string;
  name: string;
  designation: string;
  photo: string;
  quote: string;
  quoteNote: string;
  bio: string;
  areasOfWork: string[];
};

export type Director = {
  id: string;
  name: string;
  designation: string;
  photo: string;
  note: string;
  bio: string[];
};

/**
 * Leadership. Source: SKD Anandvan brochure p. 3 (photo, full quote, bio)
 * and p. 2 (Mrs. Aarti Mishra, Director — no photo or bio in the brochure).
 * The quote below is the brochure quote in full, verbatim.
 */
export const chairman: Leader = {
  id: 'pawan-mishra',
  name: 'Er. Pawan Mishra',
  designation: 'Founder & Chairman, SKD Group',
  photo: '/images/founder-pawan-mishra.jpg',
  quote:
    'Real estate is not simply about land, buildings or transactions. It is about trust, aspirations, opportunities and the future we create together. At SKD Group, our vision is to connect people with meaningful real estate opportunities through knowledge, transparency and professional commitment.',
  quoteNote: 'From the founder\u2019s message in the SKD Anandvan brochure.',
  bio: 'Er. Pawan Mishra is a real estate entrepreneur and investment consultant with over 15 years of experience. He founded SKD Propworld Pvt. Ltd. in 2011 and leads SKD Group with a focus on property advisory, strategic land opportunities and infrastructure-led development in Dholera and YEIDA.',
  areasOfWork: [
    'Dholera SIR, Gujarat',
    'YEIDA & Yamuna Expressway',
    'Residential, industrial & commercial land',
    'Land acquisition & investment advice',
  ],
};

/**
 * Mrs. Aarti Mishra — Director (brochure p. 2), with user-supplied portrait.
 */
export const director: Director = {
  id: 'aarti-mishra',
  name: 'Mrs. Aarti Mishra',
  designation: 'Director',
  photo: '/images/founder.png',
  bio: [
    'Mrs. Aarti Mishra, the esteemed Director of SKD Propworld Pvt. Ltd., embodies the core values of trust, transparency, and excellence that define the company. As the wife of Managing Director Mr. Pawan Mishra, she brings a balanced perspective and unwavering support to the leadership team, contributing to the company’s continued growth and success.',
    'Her focus on fostering strong relationships, promoting ethical practices, and upholding the company’s vision has been instrumental in shaping SKD Propworld’s reputation as a trusted name in real estate. Through her dedication and strategic guidance, she ensures that the organization remains committed to delivering exceptional solutions to its clients.',
    'With her strong leadership and vision, Mrs. Aarti Mishra continues to play a pivotal role in driving SKD Propworld Pvt. Ltd. to new heights across Delhi NCR and beyond.',
  ],
  note: 'Named in the SKD Anandvan brochure (p. 2).',
};
