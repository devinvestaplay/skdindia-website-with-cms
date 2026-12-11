import type { Metadata } from 'next';
import InterimPage from '@/components/layout/InterimPage';

export const metadata: Metadata = {
  title: 'Leadership',
  description:
    'The leadership of SKD Group — Founder & Chairman Er. Pawan Mishra and the people guiding the group with integrity since 2011.',
  alternates: { canonical: 'https://www.skdindia.com/leadership/' },
};

export default function LeadershipPage() {
  return (
    <InterimPage
      eyebrow="Leadership"
      title="Leadership Guided by Integrity."
      copy="Er. Pawan Mishra founded SKD Propworld Pvt. Ltd. in 2011 and leads SKD Group with a focus on property advisory, strategic land opportunities and infrastructure-led development in Dholera and YEIDA. The full leadership page — with verified designations, photographs and messages — arrives in Phase 4."
    />
  );
}
