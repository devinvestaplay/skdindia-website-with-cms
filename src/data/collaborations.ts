export type Collaboration = {
  id: string;
  name: string;
  /** Path under /public when a real logo file exists, e.g. '/images/partners/omaxe.svg'. */
  logo?: string;
  /** True while the name is rendered as a serif wordmark — no logo file yet. */
  wordmark: boolean;
  /** Only collaborations with verified === true are ever rendered. */
  verified: boolean;
  approved: boolean;
  /** Internal note — never rendered on the page. */
  note?: string;
};

/**
 * Group network & subsidiaries displayed in the marquee.
 */
export const collaborations: Collaboration[] = [
  {
    id: 'skd-empire',
    name: 'SKD Empire',
    wordmark: true,
    verified: true,
    approved: true,
  },
  {
    id: 'skd-propworld',
    name: 'SKD Propworld',
    wordmark: true,
    verified: true,
    approved: true,
  },
];
