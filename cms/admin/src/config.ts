/** Entity definitions driving the generic list + form UI.
 * Keys are camelCase — the backend accepts camelCase and snake_case alike.
 * 'list' = one item per line. 'pairs' = one "Label | Value" per line. */

export type FieldType =
  | 'text'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'number'
  | 'date'
  | 'url'
  | 'youtube'
  | 'image'
  | 'list'
  | 'pairs'
  | 'entity';

export type Field = {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: { value: string; label: string }[];
  entity?: 'companies' | 'projects';
  help?: string;
  rows?: number;
  placeholder?: string;
};

export type EntityConfig = {
  key: string;
  label: string;
  plural: string;
  fields: Field[];
  columns: { key: string; label: string }[];
};

export const ENTITIES: EntityConfig[] = [
  {
    key: 'companies',
    label: 'Company',
    plural: 'Companies',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'type', label: 'Type' },
      { key: 'status', label: 'Status' },
      { key: 'verified', label: 'Verified' },
      { key: 'sortOrder', label: 'Order' },
    ],
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'slug', label: 'Slug', type: 'text', help: 'Leave blank to generate from the name.' },
      { key: 'legalName', label: 'Legal name', type: 'text' },
      {
        key: 'type',
        label: 'Type',
        type: 'select',
        options: [
          { value: 'development', label: 'Development' },
          { value: 'advisory', label: 'Advisory' },
          { value: 'other', label: 'Other' },
        ],
      },
      { key: 'tagline', label: 'Tagline', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea', rows: 4 },
      { key: 'focus', label: 'Focus areas', type: 'list', help: 'One per line.' },
      { key: 'websiteUrl', label: 'Website URL', type: 'url' },
      { key: 'websiteLabel', label: 'Website label', type: 'text', placeholder: 'skdempire.in' },
      { key: 'websiteVerified', label: 'Website verified', type: 'checkbox' },
      { key: 'logoUrl', label: 'Logo', type: 'image' },
      { key: 'imageUrl', label: 'Card image', type: 'image' },
      { key: 'imageCaption', label: 'Image caption', type: 'text' },
      { key: 'imagePosition', label: 'Image position', type: 'text', placeholder: 'object-[50%_18%]', help: 'Tailwind object-position class for the card image. Leave blank for centred.' },
      { key: 'cta', label: 'Button label', type: 'text', placeholder: 'Visit SKD Empire' },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'draft', label: 'Draft' },
          { value: 'published', label: 'Published' },
        ],
      },
      { key: 'verified', label: 'Verified', type: 'checkbox', help: 'Only verified companies appear on the site.' },
      { key: 'sortOrder', label: 'Sort order', type: 'number' },
    ],
  },
  {
    key: 'projects',
    label: 'Project',
    plural: 'Projects',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'status', label: 'Status' },
      { key: 'featured', label: 'Featured' },
      { key: 'published', label: 'Published' },
      { key: 'verified', label: 'Verified' },
    ],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'slug', label: 'Slug', type: 'text', help: 'Leave blank to generate from the title.' },
      { key: 'companyId', label: 'Owning company', type: 'entity', entity: 'companies' },
      { key: 'location', label: 'Location', type: 'text' },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'ongoing', label: 'Ongoing' },
          { value: 'upcoming', label: 'Upcoming' },
          { value: 'delivered', label: 'Delivered — use Delivered Projects instead' },
        ],
      },
      { key: 'statusLabel', label: 'Status label', type: 'text', placeholder: 'Open for Enquiry' },
      { key: 'description', label: 'Description', type: 'textarea', rows: 4 },
      { key: 'imageUrl', label: 'Image', type: 'image' },
      { key: 'imageCaption', label: 'Image caption', type: 'text' },
      { key: 'imagePosition', label: 'Image position', type: 'text', placeholder: 'object-[50%_18%]', help: 'Tailwind object-position class for the card image. Leave blank for centred.' },
      { key: 'externalUrl', label: 'External URL', type: 'url', help: 'Link to the subsidiary project page, if any.' },
      { key: 'internalHref', label: 'Internal link', type: 'text', placeholder: '/projects' },
      { key: 'externalLink', label: 'Link is external', type: 'checkbox' },
      { key: 'facts', label: 'Facts', type: 'pairs', help: 'One per line: Label | Value', rows: 4 },
      { key: 'approvals', label: 'Approvals', type: 'text', placeholder: 'NA Approved · NOC Received · Clear Title' },
      { key: 'amenities', label: 'Amenities', type: 'list', help: 'One per line.' },
      { key: 'featured', label: 'Featured on homepage', type: 'checkbox' },
      { key: 'featuredOrder', label: 'Featured order', type: 'number' },
      { key: 'isDemo', label: 'Demonstration card', type: 'checkbox' },
      { key: 'demoNote', label: 'Demo note', type: 'text' },
      { key: 'published', label: 'Published', type: 'checkbox' },
      { key: 'verified', label: 'Verified', type: 'checkbox' },
    ],
  },
  {
    key: 'delivered_projects',
    label: 'Delivered Project',
    plural: 'Delivered Projects',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'deliveryYear', label: 'Year' },
      { key: 'location', label: 'Location' },
      { key: 'published', label: 'Published' },
      { key: 'verified', label: 'Verified' },
    ],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'slug', label: 'Slug', type: 'text', help: 'Leave blank to generate from the title.' },
      { key: 'companyId', label: 'Owning company', type: 'entity', entity: 'companies' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'deliveryYear', label: 'Delivery year', type: 'number', placeholder: '2024' },
      { key: 'deliveryDate', label: 'Delivery date', type: 'date' },
      { key: 'description', label: 'Description', type: 'textarea', rows: 4 },
      { key: 'imageUrl', label: 'Photo', type: 'image', help: 'Use a real completion photograph.' },
      { key: 'imageCaption', label: 'Image caption', type: 'text' },
      { key: 'gallery', label: 'Gallery', type: 'list', help: 'One image URL per line.' },
      { key: 'completionDetails', label: 'Completion details', type: 'textarea', rows: 3 },
      { key: 'published', label: 'Published', type: 'checkbox' },
      { key: 'verified', label: 'Verified', type: 'checkbox' },
    ],
  },
  {
    key: 'testimonials',
    label: 'Testimonial',
    plural: 'Testimonials',
    columns: [
      { key: 'customerName', label: 'Customer' },
      { key: 'kind', label: 'Kind' },
      { key: 'published', label: 'Published' },
      { key: 'permission', label: 'Permission' },
      { key: 'verified', label: 'Verified' },
    ],
    fields: [
      {
        key: 'kind',
        label: 'Kind',
        type: 'select',
        options: [
          { value: 'written', label: 'Written story' },
          { value: 'video', label: 'YouTube video' },
        ],
      },
      { key: 'title', label: 'Title', type: 'text', help: 'Video testimonials only.' },
      { key: 'customerName', label: 'Customer name', type: 'text', required: true },
      { key: 'quote', label: 'Quote', type: 'textarea', rows: 4, help: 'Written stories only — use the customer’s exact approved words.' },
      { key: 'projectId', label: 'Related project', type: 'entity', entity: 'projects' },
      { key: 'companyId', label: 'Related company', type: 'entity', entity: 'companies' },
      { key: 'imageUrl', label: 'Customer photo', type: 'image' },
      { key: 'youtubeUrl', label: 'YouTube URL', type: 'youtube', help: 'Watch, youtu.be or Shorts link.' },
      { key: 'permission', label: 'Publication permission confirmed', type: 'checkbox', help: 'Required before a written story can be published.' },
      { key: 'published', label: 'Published', type: 'checkbox' },
      { key: 'verified', label: 'Verified', type: 'checkbox' },
    ],
  },
  {
    key: 'collaborations',
    label: 'Collaboration',
    plural: 'Collaborations',
    columns: [
      { key: 'orgName', label: 'Organisation' },
      { key: 'wordmark', label: 'Wordmark' },
      { key: 'verified', label: 'Verified' },
      { key: 'approved', label: 'Approved' },
      { key: 'published', label: 'Published' },
    ],
    fields: [
      { key: 'orgName', label: 'Organisation name', type: 'text', required: true },
      { key: 'slug', label: 'Slug', type: 'text', help: 'Leave blank to generate from the name.' },
      { key: 'logoUrl', label: 'Logo', type: 'image', help: 'Only upload a logo you have permission to use.' },
      { key: 'wordmark', label: 'Show as text wordmark', type: 'checkbox', help: 'On while no logo file exists.' },
      { key: 'relationship', label: 'Relationship', type: 'text', help: 'Only claim a relationship type you can evidence.' },
      { key: 'note', label: 'Internal note', type: 'text', help: 'Never shown on the site.' },
      { key: 'verified', label: 'Verified', type: 'checkbox' },
      { key: 'approved', label: 'Approved to show', type: 'checkbox' },
      { key: 'sortOrder', label: 'Sort order', type: 'number' },
      { key: 'published', label: 'Published', type: 'checkbox' },
    ],
  },
  {
    key: 'leaders',
    label: 'Leader',
    plural: 'Leadership',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role' },
      { key: 'designation', label: 'Designation' },
      { key: 'published', label: 'Published' },
      { key: 'verified', label: 'Verified' },
    ],
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'slug', label: 'Slug', type: 'text', help: 'Leave blank to generate from the name.' },
      {
        key: 'role',
        label: 'Role',
        type: 'select',
        options: [
          { value: 'chairman', label: 'Chairman (full profile)' },
          { value: 'director', label: 'Director (text-only entry)' },
        ],
      },
      { key: 'designation', label: 'Designation', type: 'text', placeholder: 'Founder & Chairman, SKD Group' },
      { key: 'photoUrl', label: 'Photo', type: 'image' },
      { key: 'message', label: 'Message / quote', type: 'textarea', rows: 4 },
      { key: 'bio', label: 'Biography', type: 'textarea', rows: 4 },
      { key: 'quoteNote', label: 'Quote source note', type: 'text' },
      { key: 'areas', label: 'Areas of work', type: 'list', help: 'One per line.' },
      { key: 'sortOrder', label: 'Sort order', type: 'number' },
      { key: 'published', label: 'Published', type: 'checkbox' },
      { key: 'verified', label: 'Verified', type: 'checkbox' },
    ],
  },
];

export function entityConfig(key: string): EntityConfig {
  const found = ENTITIES.find((e) => e.key === key);
  if (!found) throw new Error(`Unknown entity: ${key}`);
  return found;
}
