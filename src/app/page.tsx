import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Leadership from '@/components/sections/Leadership';
import Companies from '@/components/sections/Companies';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import Delivered from '@/components/sections/Delivered';
import Testimonials from '@/components/sections/Testimonials';
import Collaborations from '@/components/sections/Collaborations';
import Enquiry from '@/components/sections/Enquiry';
import {
  getFeaturedProjects,
  getWrittenTestimonials,
  getVideoTestimonials,
  getLeadership,
} from '@/lib/content';

/**
 * Homepage — content comes from the custom CMS (CMS_API_URL) when configured,
 * otherwise from the local data in src/data/ (see src/lib/content.ts). The Hero,
 * About and Enquiry sections are static (brochure copy / the enquiry form).
 * Companies, Collaborations and the Footer load their own content.
 */
export default async function Home() {
  const [featured, written, video, leadership] = await Promise.all([
    getFeaturedProjects(),
    getWrittenTestimonials(),
    getVideoTestimonials(),
    getLeadership(),
  ]);

  return (
    <>
      <Hero />
      <About />
      <Leadership chairman={leadership.chairman} />
      <Companies />
      <FeaturedProjects projects={featured} />
      <Delivered />
      <Testimonials written={written} video={video} />
      <Collaborations />
      <Enquiry />
    </>
  );
}
