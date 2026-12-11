import type { Metadata } from 'next';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import { getFeaturedProjects } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'The combined project portfolio of SKD Group — developments from SKD Empire and SKD Propworld, including SKD Anandvan at Anandpur, Dholera.',
  alternates: { canonical: 'https://www.skdindia.com/projects/' },
};

export default async function ProjectsPage() {
  const featured = await getFeaturedProjects();
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white md:pt-44 md:pb-24">
        <div className="wrap">
          <h1 className="font-sans text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.15] font-bold tracking-[0.06em] text-white uppercase">
            Projects
          </h1>
          <div className="rule-gold mt-4" />
          <p className="mt-4 max-w-3xl font-display text-[clamp(1.25rem,1.9vw,1.7rem)] leading-[1.28] font-medium text-gold">
            Developments That Define Our Vision.
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75 md:text-[16px]">
            One portfolio, drawn from across the group. Every project is labelled with the
            subsidiary that owns it — SKD Anandvan, the group&apos;s featured development, is
            owned by SKD Empire.
          </p>
        </div>
      </section>

      <FeaturedProjects projects={featured} />
    </>
  );
}
