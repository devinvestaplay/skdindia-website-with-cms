import type { Metadata } from 'next';
import AnandvanDetails from '@/components/sections/AnandvanDetails';

export const metadata: Metadata = {
  title: 'SKD Anandvan — Anandpur, Dholera',
  description:
    'SKD Anandvan by SKD Empire Developers LLP: 21.16-acre NA Approved, NOC Received, Clear Title residential plotted township at Anandpur, Dholera, 0.9 km from the Ahmedabad–Dholera Expressway.',
  alternates: { canonical: 'https://www.skdindia.com/projects/skd-anandvan/' },
};

export default function SkdAnandvanPage() {
  return <AnandvanDetails />;
}
