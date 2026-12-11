import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Building2, Check, Compass, MapPin, Phone } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { Reveal, ScrollParallax } from '@/lib/motion';
import { site } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'Noida Commercial Tower — Design Proposal',
  description:
    'Upcoming commercial facade design proposal in Noida by Chhabra Architects for SKD Propworld — 30m & 18m road frontage, structural glass curtain wall, timber-soffit canopy, and dedicated basement access.',
  alternates: { canonical: 'https://www.skdindia.com/projects/noida-commercial/' },
};

const overviewMetrics = [
  { label: 'Project Type', value: 'Commercial', note: 'Corporate & commercial tower' },
  { label: 'Location', value: 'Noida', note: 'Uttar Pradesh · NCR' },
  { label: 'Scope of Work', value: 'Facade Design', note: 'Architectural elevation & site layout' },
  { label: 'Proposal Date', value: '4 Nov 2026', note: 'Design by Chhabra Architects' },
];

const sitePlanFeatures = [
  { label: 'Primary Frontage', value: '30 m Wide Road' },
  { label: 'Side Road Access', value: '18 m Wide Road' },
  { label: 'Rear Road Access', value: '18 m Wide Road No. 15' },
  { label: 'Basement Access', value: 'Dedicated Ramp Down (Way to Basement) with landscaped edge lighting' },
  { label: 'Utilities & Security', value: 'Dedicated Security Cabin & Meter Room at rear service entry' },
  { label: 'Surface Parking', value: 'Front & rear visitor parking bays with perimeter green belt' },
];

const elevationHighlights = [
  {
    title: 'Isometric Views (OP-A & OP-B)',
    description:
      'Contemporary structural glass curtain wall framed by projecting natural stone-clad boxes, stepped terrace planters, and a dramatic illuminated vertical core.',
  },
  {
    title: 'Cantilevered Timber-Soffit Canopy',
    description:
      'Signature rooftop overhang finished in warm timber cladding, supported by angled cylindrical steel V-struts over a glass-railed sky terrace.',
  },
  {
    title: 'Illuminated Perforated Jaali Spine',
    description:
      'Full-height recessed stone-textured jaali feature along the central and side elevations, backlit with warm architectural LED washing.',
  },
  {
    title: 'Front Facade & Grand Entrance',
    description:
      'Double-height recessed stone portal with a cantilevered steel-and-glass entrance canopy featuring warm linear soffit lighting.',
  },
  {
    title: 'Way to Basement',
    description:
      'Clean architectural concrete ramp descending smoothly beneath the main glass lobby, bordered by manicured shrubs and low-level bollard lighting.',
  },
  {
    title: 'Right Side Elevation',
    description:
      'Balanced symmetrical facade composition uniting floor-to-ceiling glazing, projecting double-height frames, and the central illuminated jaali column.',
  },
];

export default function NoidaCommercialPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy pt-36 pb-20 text-white md:pt-44 md:pb-28">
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
                  SKD Propworld · Upcoming
                </span>
                <span className="border border-white/25 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-white/90 uppercase">
                  Chhabra Architects
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
                Noida Commercial Tower
              </h1>
              <p className="mt-3 flex items-center gap-2 text-[14px] font-medium text-gold">
                <MapPin className="h-4 w-4 shrink-0" />
                Noida, Uttar Pradesh · Facade Design Proposal (4 Nov 2026)
              </p>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">
                An upcoming commercial development in Noida featuring a sculpted glass-and-stone
                facade proposal by Chhabra Architects — anchored by 30m and 18m wide road frontage,
                a cantilevered timber-soffit crown canopy, and dedicated basement parking access.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold px-7 py-3.5 text-[12px] font-bold tracking-[0.14em] text-navy uppercase transition hover:bg-white"
                >
                  Enquire About This Project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-gold/30 bg-white shadow-[0_24px_64px_rgba(0,0,0,0.35)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/noida-commercial.jpg"
                  alt="Noida Commercial Tower — Facade Design Proposal"
                  className="aspect-[16/10] w-full object-cover object-[50%_25%]"
                />
              </div>
            </div>
          </div>

          {/* 4 Key Metrics */}
          <div className="mt-14 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {overviewMetrics.map((item) => (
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

      {/* Site Plan & Specifications */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="Site Plan & Connectivity"
            title="Corner-Plot Access on 30m & 18m Roads."
            copy="Designed for seamless commercial circulation with a 30m main road frontage, dual 18m road access, surface parking bays, and a dedicated basement ramp."
          />

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <ScrollParallax distance={20}>
                <figure className="overflow-hidden border border-mist bg-cream" data-cursor="explore">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/noida-commercial-elevation.jpg"
                    alt="Noida Commercial Tower — Right Side Elevation"
                    className="aspect-[16/10] w-full object-cover object-[50%_30%]"
                  />
                  <figcaption className="border-t border-mist px-5 py-3 text-[12px] text-muted">
                    Commercial facade design study — structural glazing, stone framing &amp; warm architectural lighting.
                  </figcaption>
                </figure>
              </ScrollParallax>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="border border-mist bg-cream p-6 md:p-8">
                <div className="flex items-center gap-2.5 border-b border-mist pb-4">
                  <Compass className="h-5 w-5 text-gold-deep" />
                  <h3 className="text-[13px] font-bold tracking-[0.16em] text-navy uppercase">
                    Site Plan &amp; Architectural Brief
                  </h3>
                </div>
                <dl className="divide-y divide-mist">
                  {sitePlanFeatures.map((spec) => (
                    <div key={spec.label} className="grid gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                      <dt className="text-[12px] font-bold tracking-[0.08em] text-navy uppercase sm:col-span-4">
                        {spec.label}
                      </dt>
                      <dd className="text-[14px] text-muted sm:col-span-8">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Architectural & Facade Highlights */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="Design Proposal Breakdown"
            title="Facade Elements & Elevations."
            copy="Key architectural views and facade details from the Chhabra Architects commercial design proposal."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {elevationHighlights.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col border border-mist bg-white p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center bg-navy text-gold">
                      <Building2 className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-2xl font-medium text-navy">{item.title}</h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{item.description}</p>
                  <div className="mt-5 flex items-center gap-2 text-[12px] font-semibold text-gold-deep">
                    <Check className="h-4 w-4" />
                    Included in Nov 2026 Design Proposal
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Enquiry CTA */}
      <section className="bg-navy py-16 text-white md:py-20">
        <div className="wrap flex flex-wrap items-center justify-between gap-8">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-gold uppercase">
              Upcoming Commercial Opportunity
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium md:text-4xl">
              Register Interest for Noida Commercial Tower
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
