import type { Metadata } from 'next';
import Companies from '@/components/sections/Companies';

export const metadata: Metadata = {
  title: 'Our Companies',
  description:
    'The companies of SKD Group — SKD Empire (development) and SKD Propworld (property advisory) — each with its own projects, expertise and official website.',
  alternates: { canonical: 'https://www.skdindia.com/companies/' },
};

export default function CompaniesPage() {
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white md:pt-44 md:pb-24">
        <div className="wrap">
          <h1 className="font-sans text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.15] font-bold tracking-[0.06em] text-white uppercase">
            Our Companies
          </h1>
          <div className="rule-gold mt-4" />
          <p className="mt-4 max-w-3xl font-display text-[clamp(1.25rem,1.9vw,1.7rem)] leading-[1.28] font-medium text-gold">
            The Companies of SKD Group.
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75 md:text-[16px]">
            SKD Empire develops the group&apos;s residential townships. SKD Propworld advises
            clients across residential, commercial and industrial land. Each company manages its
            own projects — SKD India brings their collective portfolio together.
          </p>
        </div>
      </section>

      <Companies />
    </>
  );
}
