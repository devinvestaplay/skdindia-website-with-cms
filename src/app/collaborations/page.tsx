import type { Metadata } from 'next';
import InterimPage from '@/components/layout/InterimPage';

export const metadata: Metadata = {
  title: 'Collaborations',
  description:
    'The verified partners and associations of SKD Group — relationships built on trust, shown only once confirmed.',
  alternates: { canonical: 'https://www.skdindia.com/collaborations/' },
};

export default function CollaborationsPage() {
  return (
    <InterimPage
      eyebrow="Collaborations"
      title="Relationships Built on Trust."
      copy="SKD Group works with Omaxe and Godrej Properties. The full list of verified partners and associations will be published here as each relationship is confirmed."
    />
  );
}
