export type WrittenTestimonial = {
  id: string;
  quote: string;
  name: string;
  project: string;
  companyId: 'skd-empire' | 'skd-propworld';
  image?: string;
  /** Publication permission confirmed by the customer. */
  permission: boolean;
  real: boolean;
};

export type VideoTestimonial = {
  id: string;
  /** Full YouTube URL as pasted by an administrator. */
  youtubeUrl: string;
  title: string;
  customerName: string;
  project: string;
  real: boolean;
};

/** Add customer quotes here; each entry renders as a text feedback card. */
export const writtenTestimonials: WrittenTestimonial[] = [];

/** Add YouTube links here. Cards show thumbnails and play muted on hover or tap. */
export const videoTestimonials: VideoTestimonial[] = [];
