'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Compass,
  MapPin,
  Phone,
  ShieldCheck,
  Trees,
} from 'lucide-react';
import gsap from 'gsap';
import SectionHeading from '@/components/ui/SectionHeading';
import { prefersReducedMotion, Reveal, ScrollParallax } from '@/lib/motion';
import { site } from '@/data/navigation';
import {
  activationAnchors,
  activationAreaMetrics,
  anandvanAmenities,
  anandvanHighlights,
  anandvanMeta,
  dholeraScaleComparison,
  dholeraTimeline,
  growthDrivers,
  locationDistances,
  propertySpecs,
  sanctuaryPillars,
} from '@/data/anandvan';

const dholeraTabs = [
  { id: 'drivers', label: 'Growth Drivers & Scale' },
  { id: 'connectivity', label: 'Location & Connectivity' },
  { id: 'timeline', label: 'Dholera SIR Timeline' },
] as const;

type DholeraTabId = (typeof dholeraTabs)[number]['id'];

export default function AnandvanDetails() {
  const [activeTab, setActiveTab] = useState<DholeraTabId>('drivers');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const isFirst = useRef(true);
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  useEffect(() => {
    const update = () => {
      const btn = tabRefs.current[activeTab];
      if (!btn) return;
      setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [activeTab]);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    const el = panelRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-tab-item]'),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'power3.out' },
      );
    }, el);
    return () => ctx.revert();
  }, [activeTab]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pt-36 pb-20 text-white md:pt-44 md:pb-28">
        <div className="wrap">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] text-gold uppercase transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All Projects
          </Link>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="border border-gold/50 bg-gold/10 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-gold uppercase">
                  {anandvanMeta.subsidiary}
                </span>
                <span className="border border-white/25 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-white/90 uppercase">
                  {anandvanMeta.status}
                </span>
              </div>

              <h1 className="mt-5 font-display text-5xl font-medium tracking-tight text-white md:text-6xl lg:text-7xl">
                {anandvanMeta.title}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-[14px] font-medium text-gold">
                <MapPin className="h-4 w-4 shrink-0" />
                {anandvanMeta.subtitle}
              </p>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">
                {anandvanMeta.tagline} — a 21.16-acre premier gated residential plotted township at
                Anandpur, Dholera, featuring 150, 200 &amp; 250 sq yd plots, a 60 ft entry road,
                40 ft main avenue, and full community amenities just 0.9 km from the
                Ahmedabad–Dholera Expressway.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold px-7 py-3.5 text-[12px] font-bold tracking-[0.14em] text-navy uppercase transition hover:bg-white"
                >
                  Enquire About Plots
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={anandvanMeta.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/35 px-7 py-3.5 text-[12px] font-bold tracking-[0.14em] text-white uppercase transition hover:border-gold hover:text-gold"
                >
                  Visit Official Page
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-gold/30 bg-white shadow-[0_24px_64px_rgba(0,0,0,0.35)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={anandvanMeta.heroImage}
                  alt="SKD Anandvan — Premium Residential Plots, Anandpur, Dholera"
                  className="aspect-[16/10] w-full object-cover object-[50%_18%]"
                />
              </div>
            </div>
          </div>

          {/* 4 Key Metrics */}
          <div className="mt-14 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {anandvanHighlights.map((item) => (
              <div key={item.label} className="border border-white/10 bg-white/5 p-5">
                <p className="text-[11px] font-bold tracking-[0.16em] text-gold uppercase">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-2xl font-medium text-white md:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-[13px] text-white/70">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Master Plan & Property Specifications */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="Master Plan & Specifications"
            title="21.16 Acres Premier Township Layout."
            copy="Survey Nos. 41 & 48 at Anandpur, Dholera — planned around a 60 ft grand entry road, 40 ft main avenue, landscaped garden parks, and a central clubhouse."
          />

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <ScrollParallax distance={20}>
                <figure className="overflow-hidden border border-mist bg-cream" data-cursor="explore">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={anandvanMeta.aerialImage}
                    alt="SKD Anandvan 3D Aerial Master Plan — Survey 41 and 48"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <figcaption className="border-t border-mist px-5 py-3 text-[12px] text-muted">
                    3D Aerial View — Artist&apos;s impression of the same layout as the site plan (not to scale).
                  </figcaption>
                </figure>
              </ScrollParallax>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="border border-mist bg-cream p-6 md:p-8">
                <div className="flex items-center gap-2.5 border-b border-mist pb-4">
                  <ShieldCheck className="h-5 w-5 text-gold-deep" />
                  <h3 className="text-[13px] font-bold tracking-[0.16em] text-navy uppercase">
                    Property Details &amp; Specifications
                  </h3>
                </div>
                <dl className="divide-y divide-mist">
                  {propertySpecs.map((spec) => (
                    <div key={spec.label} className="grid gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                      <dt className="text-[12px] font-bold tracking-[0.08em] text-navy uppercase sm:col-span-4">
                        {spec.label}
                      </dt>
                      <dd className="text-[14px] text-muted sm:col-span-8">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[11px] text-muted/80">
                  *Plot dimensions, areas, and specifications are indicative and subject to final layout approvals.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Sanctuary of Natural Surroundings */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="Living Experience"
            title="A Sanctuary of Natural Surroundings & Fresh Air."
            copy="Designed as a calm, green residential sanctuary — combining open countryside air with gated security and sustainable planning."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {sanctuaryPillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.08}>
                <div className="flex h-full flex-col border border-mist bg-white p-7 md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center bg-navy text-gold">
                      <Trees className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-2xl font-medium text-navy">{pillar.title}</h3>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-[14px] text-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Community & Leisure Amenities */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="Community & Leisure"
            title="Thoughtfully Planned Amenities."
            copy="Spaces for relaxation, spirituality, fitness, and family life — integrated into the 21.16-acre master layout."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {anandvanAmenities.map((item, idx) => (
              <Reveal key={item.name} delay={idx * 0.05}>
                <div className="h-full border border-mist bg-cream p-6 transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(20,44,60,0.06)]">
                  <p className="text-[11px] font-bold tracking-[0.16em] text-gold-deep uppercase">
                    0{idx + 1}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-navy">{item.name}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Dholera SIR Intelligence Tabs */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="Why Dholera, Why Now"
            title="Growth Drivers, Connectivity & SIR Timeline."
            copy="Explore the regional infrastructure, comparative scale, and 2009–2026 Dholera Special Investment Region milestones surrounding SKD Anandvan."
          />

          <div
            className="relative mt-8 inline-flex flex-wrap gap-1 border border-navy/15 bg-white p-1"
            role="tablist"
            aria-label="Dholera SIR details"
          >
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
              }}
              className="pointer-events-none absolute top-1 bottom-1 left-0 bg-navy transition-[transform,width] duration-300 ease-out motion-reduce:transition-none"
            />
            {dholeraTabs.map((t) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[t.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                onClick={() => setActiveTab(t.id)}
                className={`relative z-10 px-5 py-2.5 text-[12px] font-bold tracking-[0.12em] uppercase transition-colors duration-300 ${
                  activeTab === t.id ? 'text-white' : 'text-muted hover:text-navy'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div ref={panelRef} className="mt-10">
            {activeTab === 'drivers' && (
              <div className="space-y-12">
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {growthDrivers.map((d) => (
                    <div key={d.title} data-tab-item className="border border-mist bg-white p-6">
                      <h3 className="font-display text-2xl font-medium text-navy">{d.title}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-muted">{d.text}</p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-8 lg:grid-cols-12">
                  <div data-tab-item className="border border-mist bg-white p-7 lg:col-span-6">
                    <p className="text-[11px] font-bold tracking-[0.16em] text-gold-deep uppercase">
                      Comparative Scale
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-medium text-navy">
                      Dholera SIR — 920 sq. km.
                    </h3>
                    <p className="mt-2 text-[14px] text-muted">
                      India&apos;s largest greenfield smart city — larger than Singapore, Mumbai,
                      and nearly double the size of Ahmedabad.
                    </p>
                    <div className="mt-6 space-y-3">
                      {dholeraScaleComparison.map((c) => (
                        <div
                          key={c.city}
                          className={`flex items-center justify-between border px-4 py-3 ${
                            c.highlight ? 'border-gold bg-navy text-white' : 'border-mist bg-cream text-navy'
                          }`}
                        >
                          <div>
                            <p className="text-[14px] font-bold">{c.city}</p>
                            <p className={`text-[12px] ${c.highlight ? 'text-white/75' : 'text-muted'}`}>
                              {c.note}
                            </p>
                          </div>
                          <span className={`font-display text-2xl font-semibold ${c.highlight ? 'text-gold' : ''}`}>
                            {c.area}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div data-tab-item className="border border-mist bg-white p-7 lg:col-span-6">
                    <p className="text-[11px] font-bold tracking-[0.16em] text-gold-deep uppercase">
                      Phase 1 Industrial &amp; Urban Hub
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-medium text-navy">
                      Dholera SIR Activation Area
                    </h3>
                    <div className="mt-5 grid grid-cols-2 gap-4">
                      {activationAreaMetrics.map((m) => (
                        <div key={m.label} className="border border-mist bg-cream p-4">
                          <p className="font-display text-2xl font-semibold text-navy">{m.value}</p>
                          <p className="mt-1 text-[12px] font-bold text-gold-deep uppercase">{m.label}</p>
                          <p className="mt-1 text-[12px] text-muted">{m.note}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 border-t border-mist pt-5">
                      <p className="text-[11px] font-bold tracking-[0.14em] text-navy uppercase">
                        Key Anchors &amp; Planned Infrastructure
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {activationAnchors.map((a) => (
                          <span
                            key={a}
                            className="border border-navy/15 bg-cream px-3 py-1 text-[12px] font-medium text-navy"
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'connectivity' && (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {locationDistances.map((loc) => (
                  <div key={loc.place} data-tab-item className="border border-mist bg-white p-6">
                    <div className="flex items-center justify-between gap-2">
                      <Compass className="h-5 w-5 text-gold-deep" />
                      <span className="bg-navy px-3 py-1 text-[12px] font-bold text-gold">
                        {loc.distance}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-medium text-navy">{loc.place}</h3>
                    <p className="mt-2 text-[14px] text-muted">{loc.note}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {dholeraTimeline.map((item) => (
                  <div
                    key={`${item.date}-${item.event}`}
                    data-tab-item
                    className="border border-mist bg-white p-5"
                  >
                    <p className="text-[12px] font-bold tracking-[0.16em] text-gold-deep uppercase">
                      {item.date}
                    </p>
                    <p className="mt-2 text-[15px] font-semibold text-navy">{item.event}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom Enquiry CTA */}
      <section className="bg-navy py-16 text-white md:py-20">
        <div className="wrap flex flex-wrap items-center justify-between gap-8">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-gold uppercase">
              Schedule a Site Visit or Request Brochure
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium md:text-4xl">
              Interested in SKD Anandvan, Dholera?
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold px-7 py-3.5 text-[12px] font-bold tracking-[0.14em] text-navy uppercase transition hover:bg-white"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 border border-white/30 px-7 py-3.5 text-[12px] font-bold tracking-[0.14em] text-white uppercase transition hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4 text-gold" />
              {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
