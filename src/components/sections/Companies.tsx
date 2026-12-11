import { ArrowUpRight, Check } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { Reveal } from '@/lib/motion';
import { getCompanies } from '@/lib/content';

export default async function Companies() {
  // CMS data when CMS_API_URL is set, otherwise the local data in
  // src/data/companies.ts (see src/lib/content.ts).
  const companies = await getCompanies();
  return (
    <section id="group-companies" className="bg-[#faf8f5] py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our Group Companies"
            title="A world of possibilities."
            copy="Explore the companies shaping our vision, from property advisory to plotted township development."
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {companies.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden bg-white">
                <div className="relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.image}
                    alt={`${c.name} — ${c.tagline}`}
                    className={`aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105 ${c.imagePosition ?? 'object-center'}`}
                  />
                  <span className="absolute right-4 bottom-2 text-[11px] tracking-wide text-white/70">
                    {c.imageCaption}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <p className="text-[12px] font-bold tracking-[0.18em] text-gold-deep uppercase">
                    {c.tagline}
                  </p>
                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <h3 className="font-sans text-2xl font-light tracking-tight text-navy md:text-4xl">
                      {c.name}
                    </h3>
                    <span className="shrink-0 text-[12px] font-semibold text-muted">{c.legalName}</span>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted md:text-[16px]">
                    {c.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {c.focus.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[14px] font-medium text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-mist pt-6">
                    <a
                      href={c.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-[12px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-gold hover:text-navy"
                    >
                      {c.cta}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <span className="text-[13px] font-semibold text-muted">
                      {c.websiteLabel}
                      {!c.websiteVerified && ' — website to be confirmed'}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
