import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Preloader from '@/components/layout/Preloader';
import CustomCursor from '@/components/ui/CustomCursor';
import CookieConsent from '@/components/ui/CookieConsent';
import { MotionProvider } from '@/lib/motion';
import { site } from '@/data/navigation';

export const metadata: Metadata = {
  metadataBase: new URL(site.canonical),
  title: {
    default: 'SKD Group | Building Trust. Shaping Tomorrow.',
    template: '%s | SKD Group',
  },
  description:
    'SKD Group is the corporate home of SKD Empire and SKD Propworld — a unified presence for the people, companies, partnerships and developments shaping meaningful real estate opportunities since 2011.',
  alternates: { canonical: site.canonical },
  openGraph: {
    type: 'website',
    siteName: 'SKD Group',
    title: 'SKD Group | Building Trust. Shaping Tomorrow.',
    description:
      'One Group. Many Visions. A Shared Commitment — the corporate home of SKD Empire and SKD Propworld.',
    url: site.canonical,
  },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SKD Group',
  url: site.canonical,
  slogan: site.tagline,
  foundingDate: '2011',
  telephone: site.phone,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '7th & 8th Floor, Kaisons Alpha Square, Alpha 1 Commercial Belt',
    addressLocality: 'Greater Noida',
    addressRegion: 'Uttar Pradesh',
    postalCode: '201308',
    addressCountry: 'IN',
  },
  subOrganization: [
    { '@type': 'Organization', name: 'SKD Empire Developers LLP', url: 'https://www.skdempire.in' },
    { '@type': 'Organization', name: 'SKD Propworld Pvt. Ltd.', url: 'https://www.skdpropworld.com' },
  ],
};

/**
 * Dismisses the preloader: minimum ~1.1s so the logo is seen, hard fail-safe
 * at ~3.5s so it can never trap the page — works even if React fails.
 * Reduced-motion shortens the minimum to 600ms.
 */
const PRELOADER_SCRIPT = `(function(){var done=function(){var el=document.getElementById('skd-preloader');if(el)el.classList.add('done')};var reduced=false;try{reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}var min=reduced?350:700;var t0=Date.now();var hide=function(){setTimeout(done,Math.max(0,min-(Date.now()-t0)))};if(document.readyState==='complete'){hide()}else{window.addEventListener('load',hide)}setTimeout(done,2600);})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{'#skd-preloader{display:none}'}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <Preloader />
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_SCRIPT }} />
        <MotionProvider>
          <CustomCursor />
          <Header />
          <main>{children}</main>
          <Footer />
          <CookieConsent />
        </MotionProvider>
      </body>
    </html>
  );
}
