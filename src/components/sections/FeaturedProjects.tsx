'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import gsap from 'gsap';
import SectionHeading from '@/components/ui/SectionHeading';
import { prefersReducedMotion, Reveal } from '@/lib/motion';
import { featuredProjects, type Project } from '@/data/projects';

const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'skd-empire', label: 'SKD Empire' },
  { id: 'skd-propworld', label: 'SKD Propworld' },
  { id: 'upcoming', label: 'Upcoming' },
] as const;

type FilterId = (typeof filters)[number]['id'];

export default function FeaturedProjects({ projects }: { projects?: Project[] }) {
  const [filter, setFilter] = useState<FilterId>('all');
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  // CMS data arrives as a prop from the server page; without it the local
  // data in src/data/projects.ts is used (see src/lib/content.ts).
  const list = projects ?? featuredProjects;

  const visible = useMemo(() => {
    if (filter === 'all') return list;
    if (filter === 'upcoming') return list.filter((p) => p.status === 'upcoming');
    return list.filter((p) => p.companyId === filter);
  }, [filter, list]);

  // Measure active tab for the sliding pill indicator.
  useEffect(() => {
    const updateIndicator = () => {
      const btn = tabRefs.current[filter];
      if (!btn) return;
      setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [filter]);

  // Smooth GSAP transition when switching tabs.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    const el = panelRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('[data-tab-item]');
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 18, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1, duration: 0.48, stagger: 0.07, ease: 'power3.out' },
        );
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
        );
      }
    }, el);
    return () => ctx.revert();
  }, [filter]);

  return (
    <section id="developments" className="bg-[#faf8f5] py-20 md:py-28">
      <div className="wrap">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Developments That Define Our Vision."
          copy="A portfolio drawn from across the group — each project labelled with the subsidiary that owns it, and linked to the right place to explore it."
        />

        <Reveal delay={0.08}>
          <div
            ref={tabListRef}
            className="relative mt-8 inline-flex flex-wrap gap-1 border border-navy/15 bg-white p-1"
            role="tablist"
            aria-label="Filter featured projects"
          >
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
              }}
              className="pointer-events-none absolute top-1 bottom-1 left-0 bg-navy transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
            />
            {filters.map((f) => (
              <button
                key={f.id}
                ref={(el) => {
                  tabRefs.current[f.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`relative z-10 px-5 py-2.5 text-[12px] font-bold tracking-[0.12em] uppercase transition-colors duration-300 ${
                  filter === f.id
                    ? 'text-white'
                    : 'text-muted hover:text-navy'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div ref={panelRef}>
          {visible.length === 0 ? (
            <div data-tab-item className="mt-10 py-10 text-center">
              <p className="text-[12px] font-bold tracking-[0.18em] text-navy uppercase">
                No projects from this company yet
              </p>
              <p className="mt-2 text-[14px] text-muted">
                Approved subsidiary projects will appear here as they are added to the portfolio.
              </p>
            </div>
          ) : (
            <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 sm:mx-8 lg:mx-10 xl:grid xl:grid-cols-2 xl:overflow-visible xl:px-0">
              {visible.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.08} className="w-[85vw] shrink-0 snap-start sm:w-[70vw] lg:w-auto xl:w-auto">
                  <article data-tab-item data-cursor="explore" className="group flex h-full flex-col overflow-hidden border border-mist bg-white transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(20,44,60,0.08)]">
                  <div className="relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={p.title}
                      className={`aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-105 ${p.imagePosition ?? 'object-center'}`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7 md:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[12px] font-bold tracking-[0.16em] text-gold-deep uppercase">
                        {p.companyLabel}
                      </p>
                      <p className="text-[12px] font-bold tracking-[0.16em] text-navy uppercase">
                        {p.statusLabel}
                      </p>
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-3">
                      <h3 className="font-display text-3xl font-medium text-navy">{p.title}</h3>
                      <span className="mt-1 flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-muted">
                        <MapPin className="h-4 w-4 text-gold" />
                        {p.location}
                      </span>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.description}</p>
                    {p.facts && (
                      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-mist pt-5 sm:grid-cols-4">
                        {p.facts.map((f) => (
                          <div key={f.label}>
                            <dt className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                              {f.label}
                            </dt>
                            <dd className="mt-1 text-[14px] font-bold text-navy">{f.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {p.approvals && (
                      <p className="mt-5 border-t border-mist pt-5 text-[13px] font-semibold tracking-wide text-navy">
                        {p.approvals}
                      </p>
                    )}
                    {p.amenities && (
                      <p className="mt-3 text-[13px] leading-relaxed text-muted">
                        <span className="text-[11px] font-semibold tracking-[0.14em] text-navy uppercase">
                          Amenities —{' '}
                        </span>
                        {p.amenities.join(' · ')}
                      </p>
                    )}
                    {p.demoNote && (
                      <p className="mt-4 text-[12px] leading-relaxed text-muted">{p.demoNote}</p>
                    )}
                    <div className="mt-6 flex items-center justify-between border-t border-mist pt-5">
                      <span className="text-[11px] tracking-wide text-muted/70">{p.imageCaption}</span>
                      <a
                        href={p.href}
                        target={p.external ? '_blank' : undefined}
                        rel={p.external ? 'noreferrer' : undefined}
                        className="inline-flex shrink-0 items-center gap-2 text-[12px] font-bold tracking-[0.14em] text-navy uppercase transition hover:text-gold-deep"
                      >
                        Explore Project
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
