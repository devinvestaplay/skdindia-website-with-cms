import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { Reveal } from '@/lib/motion';
import projects from '@/data/delivered-projects.json';

export default function Delivered() {
  return (
    <section id="delivered-projects" className="bg-[#faf8f5] py-20 text-navy md:py-28">
      <div className="wrap">
        <SectionHeading align="center" eyebrow="Delivered Projects" title="YEIDA Project Highlights" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.05}>
              <article className="flex h-full flex-col rounded-2xl bg-white px-7 py-8 text-center shadow-[0_3px_18px_rgba(20,44,60,0.09)] md:px-8">
                <h3 className="font-display text-3xl font-semibold leading-tight md:text-4xl">{project.title}</h3>
                <p className="mt-4 flex-1 text-[17px] leading-relaxed text-navy/80">{project.description}</p>
                <details className="mt-7 text-left">
                  <summary className="cursor-pointer text-center text-sm font-semibold text-gold-deep transition hover:text-navy">View project details</summary>
                  <div className="mt-4 border-t border-mist pt-4 text-sm leading-relaxed text-muted">
                    <p>{project.title} · YEIDA / Yamuna Expressway</p>
                    <Link href={`/contact?project=${encodeURIComponent(project.title)}`} className="mt-4 inline-flex items-center gap-2 font-semibold text-navy">
                      Enquire about this project <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </details>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
