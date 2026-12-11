import type { Metadata } from 'next';
import InterimPage from '@/components/layout/InterimPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy of SKD Group — how enquiries and contact information are handled.',
  alternates: { canonical: 'https://www.skdindia.com/privacy-policy/' },
};

export default function PrivacyPage() {
  return (
    <InterimPage
      eyebrow="Legal"
      title="Privacy Policy."
      copy="The full privacy policy for www.skdindia.com will be published here before launch, covering how enquiry details shared with SKD Group are collected, used and protected. Contact details shared through the enquiry form are used only to respond to your enquiry."
    />
  );
}
