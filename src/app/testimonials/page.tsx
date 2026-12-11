import type { Metadata } from 'next';
import Testimonials from '@/components/sections/Testimonials';
import { getWrittenTestimonials, getVideoTestimonials } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Testimonials',
  description:
    'Customer stories from SKD Group — approved written testimonials and YouTube video testimonials from clients across the group.',
  alternates: { canonical: 'https://www.skdindia.com/testimonials/' },
};

export default async function TestimonialsPage() {
  const [written, video] = await Promise.all([getWrittenTestimonials(), getVideoTestimonials()]);
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white md:pt-44 md:pb-24">
        <div className="wrap">
          <h1 className="font-sans text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.15] font-bold tracking-[0.06em] text-white uppercase">
            Testimonials
          </h1>
          <div className="rule-gold mt-4" />
          <p className="mt-4 max-w-3xl font-display text-[clamp(1.25rem,1.9vw,1.7rem)] leading-[1.28] font-medium text-gold">
            In Their Words.
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75 md:text-[16px]">
            Approved customer stories — written and video — shared with confirmed client
            permission across SKD Propworld and SKD Empire.
          </p>
        </div>
      </section>

      <Testimonials written={written} video={video} />
    </>
  );
}
