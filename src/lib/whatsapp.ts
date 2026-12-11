import { site } from '@/data/navigation';

export type EnquiryKind = 'project' | 'business';

export function buildWhatsAppUrl(opts: {
  name: string;
  phone: string;
  kind: EnquiryKind;
  message?: string;
  company?: string;
}): string {
  const lines = [
    'Hello SKD Group,',
    '',
    `I would like to make a ${opts.kind === 'business' ? 'business' : 'project'} enquiry.`,
    `Name: ${opts.name}`,
    `Phone: ${opts.phone}`,
  ];
  if (opts.company) lines.push(`Company: ${opts.company}`);
  if (opts.message) lines.push('', opts.message);
  lines.push('', '— Sent from www.skdindia.com');
  return `${site.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
}
