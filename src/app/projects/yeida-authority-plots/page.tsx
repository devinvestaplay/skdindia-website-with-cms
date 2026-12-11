import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check, Compass, MapPin, Phone, ShieldCheck } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { Reveal, ScrollParallax } from '@/lib/motion';
import { site } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'YEIDA Authority Residential Plots — Yamuna Expressway',
  description:
    'YEIDA Authority Residential Plots by SKD Propworld — authority-approved residential and industrial plots on the Yamuna Expressway near Noida International Airport, starting from ₹1.9 Crore*.',
  alternates: { canonical: 'https://www.skdindia.com/projects/yeida-authority-plots/' },
};

const keyMetrics = [
  { label: 'Starting From', value: '₹1.9 Crore*', note: 'Indicative starting price' },
  { label: 'Property Type', value: 'Plot', note: 'Residential & industrial plots' },
  { label: 'Registration Type', value: 'Unregistered', note: 'YEIDA allotment & transfer' },
  { label: 'Approval / RERA', value: 'Authority Approved', note: 'Yamuna Expressway Industrial Dev. Authority' },
];

const specifications = [
  { label: 'Project Name', value: 'YEIDA Authority Residential Plots' },
  { label: 'Advisory Partner', value: 'SKD Propworld Pvt. Ltd.' },
  { label: 'Location', value: 'Yamuna Expressway (YEIDA)' },
  { label: 'Property Type', value: 'Plot (Residential & Industrial)' },
  { label: 'Type', value: 'Unregistered' },
  { label: 'RERA / Approval', value: 'Authority Approved' },
  { label: 'Status', value: 'Launched · Trending · SKD Top Pick' },
  { label: 'Starting Price', value: '₹1.9 Crore*' },
];

const usps = [
  {
    title: 'Noida International Airport',
    description: 'Direct corridor proximity to the upcoming Jewar / Noida International Airport.',
  },
  {
    title: 'International Film City',
    description: 'Adjacent to the planned International Film City media and entertainment hub.',
  },
  {
    title: 'Industrial Hub',
    description: 'Surrounded by YEIDA industrial sectors driving long-term employment and demand.',
  },
  {
    title: 'Sports City',
    description: 'Connected to the Yamuna Expressway Sports City and Buddh International Circuit belt.',
  },
  {
    title: 'Educational Hub',
    description: 'Close to established universities, colleges, and institutional campuses along YEIDA.',
  },
];

export default function YeidaAuthorityPlotsPage() {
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
                  SKD Propworld · SKD Top Pick
                </span>
                <span className="border border-white/25 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-white/90 uppercase">
                  Launched · Trending
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
                YEIDA Authority Residential Plots
              </h1>
              <p className="mt-3 flex items-center gap-2 text-[14px] font-medium text-gold">
                <MapPin className="h-4 w-4 shrink-0" />
                Yamuna Expressway (YEIDA) · Authority Approved
              </p>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">
                YEIDA (Yamuna Expressway Industrial Development Authority) offers residential and
                industrial plots near the upcoming Noida International Airport — starting from{' '}
                <strong className="text-gold">₹1.9 Crore*</strong>.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold px-7 py-3.5 text-[12px] font-bold tracking-[0.14em] text-navy uppercase transition hover:bg-white"
                >
                  Enquire About YEIDA Plots
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 border border-white/35 px-7 py-3.5 text-[12px] font-bold tracking-[0.14em] text-white uppercase transition hover:border-gold hover:text-gold"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  {site.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-gold/30 bg-white shadow-[0_24px_64px_rgba(0,0,0,0.35)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/YEIDA.png"
                  alt="Yamuna Expressway (YEIDA) — Authority Approved Plots"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4 Key Metrics */}
          <div className="mt-14 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {keyMetrics.map((item) => (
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

      {/* Specifications & Overview */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="Property Overview"
            title="Authority-Approved Plots on Yamuna Expressway."
            copy="Advised by SKD Propworld — complete documentation guidance, site visits, and transfer support across YEIDA residential and industrial sectors."
          />

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <ScrollParallax distance={20}>
                <figure className="overflow-hidden border border-mist bg-cream" data-cursor="explore">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/delivered-demo-1.jpg"
                    alt="Yamuna Expressway plotted corridor"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <figcaption className="border-t border-mist px-5 py-3 text-[12px] text-muted">
                    Yamuna Expressway (YEIDA) corridor.
                  </figcaption>
                </figure>
              </ScrollParallax>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="border border-mist bg-cream p-6 md:p-8">
                <div className="flex items-center gap-2.5 border-b border-mist pb-4">
                  <ShieldCheck className="h-5 w-5 text-gold-deep" />
                  <h3 className="text-[13px] font-bold tracking-[0.16em] text-navy uppercase">
                    Plot Details &amp; Status
                  </h3>
                </div>
                <dl className="divide-y divide-mist">
                  {specifications.map((spec) => (
                    <div key={spec.label} className="grid gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                      <dt className="text-[12px] font-bold tracking-[0.08em] text-navy uppercase sm:col-span-4">
                        {spec.label}
                      </dt>
                      <dd className="text-[14px] text-muted sm:col-span-8">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[11px] text-muted/80">
                  *Starting price is indicative and subject to plot size, sector, and availability.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Key USPs */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="Key Growth Anchors (USP)"
            title="Five Infrastructure Drivers Along YEIDA."
            copy="Every YEIDA plot benefits from mega infrastructure catalysts taking shape along the Yamuna Expressway."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {usps.map((u, idx) => (
              <Reveal key={u.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col border border-mist bg-white p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center bg-navy text-gold">
                      <Compass className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-2xl font-medium text-navy">{u.title}</h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{u.description}</p>
                  <div className="mt-5 flex items-center gap-2 text-[12px] font-semibold text-gold-deep">
                    <Check className="h-4 w-4" />
                    YEIDA Growth Corridor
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
              Starting from ₹1.9 Crore*
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium md:text-4xl">
              Book a Consultation for YEIDA Authority Plots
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
