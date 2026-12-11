'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Building2, Check, Compass, ShieldCheck } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { CountUp, Reveal, ScrollParallax } from '@/lib/motion';
import { chairman as localChairman, type Leader } from '@/data/leadership';
import { site } from '@/data/navigation';

const stats = [
  { value: 15, suffix: '+', label: 'Years of experience' },
  { value: 5000, suffix: '+', label: 'Clients served' },
  { value: 100, suffix: '+', label: 'Projects advised' },
  { value: 100, suffix: '%', label: 'Transparency' },
];

const storyMilestones = [
  {
    period: '2011',
    title: 'Foundation of SKD Propworld',
    subtitle: 'Greater Noida · Property Advisory & Land Consulting',
    description:
      'Er. Pawan Mishra founded SKD Propworld Pvt. Ltd. in 2011 with a clear purpose: to bring knowledge, documentation clarity, and ethical advisory to real estate and land investments.',
    highlights: [
      'Established corporate roots in Greater Noida',
      'Built a foundation around NA/NOC verification & clear-title consulting',
    ],
  },
  {
    period: '2014 – 2017',
    title: 'YEIDA & Yamuna Expressway Specialization',
    subtitle: 'Residential, Commercial & Industrial Plots',
    description:
      'As infrastructure accelerated around Greater Noida and the Yamuna Expressway Industrial Development Authority (YEIDA), SKD Propworld became a trusted specialist for verified plot opportunities.',
    highlights: [
      'Guided early investors across YEIDA & Greater Noida sectors',
      'Established end-to-end site visit, documentation & registry support',
    ],
  },
  {
    period: '2018 – 2021',
    title: '100+ Projects & Developer Collaborations',
    subtitle: 'NCR Growth Corridors · Jewar Airport & Film City Belt',
    description:
      'Expanding its advisory footprint near the upcoming Jewar International Airport and Film City corridor, the group grew to serve 5000+ clients and forged trusted relationships with leading real estate developers.',
    highlights: [
      'Crossed 100+ advised projects & 5000+ satisfied clients',
      'Recognized for transparent, relationship-first real estate consulting',
    ],
  },
  {
    period: '2022 – 2024',
    title: 'Launch of SKD Empire & Dholera Expansion',
    subtitle: 'From Advisory to Plotted Township Development',
    description:
      'Recognizing the transformative potential of the Dholera Special Investment Region (SIR), the group expanded into direct development through SKD Empire Developers LLP — assembling Survey Nos. 41 & 48 at Anandpur, Dholera.',
    highlights: [
      'Unified advisory (SKD Propworld) & development (SKD Empire) under SKD Group',
      'Secured 21.16 acres just 0.9 km from the Ahmedabad–Dholera Expressway',
    ],
  },
  {
    period: '2025 – 2026',
    title: 'SKD Group Today & SKD Anandvan',
    subtitle: 'Building Trust. Shaping Tomorrow.',
    description:
      'Headquartered at Kaisons Alpha Square, Greater Noida under the leadership of Founder & Chairman Er. Pawan Mishra, SKD Group is actively developing SKD Anandvan — a 21.16-acre NA-approved, NOC-received, clear-title gated residential township in Dholera.',
    highlights: [
      'SKD Anandvan open for enquiry with 150, 200 & 250 sq yd plots',
      'Two synergistic engines: SKD Empire (Development) & SKD Propworld (Advisory)',
    ],
  },
];

const strengths = [
  {
    title: 'YEIDA & Greater Noida Specialists',
    text: 'Verified residential, commercial & industrial plots near Jewar Airport & Film City.',
  },
  {
    title: 'Dholera SIR Expansion',
    text: 'Developers of SKD Anandvan, a 21.16-acre plotted township at Anandpur.',
  },
  {
    title: 'End-to-End Advisory',
    text: 'Transparent documentation, NA/NOC verification, site visits & registry support.',
  },
  {
    title: 'Corporate Headquarters',
    text: '7th & 8th Floor, Kaisons Alpha Square, Alpha 1 Commercial Belt, Greater Noida · +91 90910 10909',
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: 'Transparency First',
    text: 'Every recommendation and development is backed by verified NA/NOC approvals, clear titles, and straightforward documentation.',
  },
  {
    icon: Compass,
    title: 'Infrastructure-Led Vision',
    text: 'We focus on high-growth corridors anchored by expressways, airports, and industrial hubs — from YEIDA to Dholera SIR.',
  },
  {
    icon: Building2,
    title: 'Long-Term Relationships',
    text: 'More than transactions, our 15+ year journey is built on enduring trust with over 5000 families and institutional partners.',
  },
];

export default function AboutPageContent({ chairman }: { chairman?: Leader }) {
  // CMS data arrives as a prop from the server page; without it the local
  // data in src/data/leadership.ts is used (see src/lib/content.ts).
  const leader = chairman ?? localChairman;
  return (
    <>
      {/* Hero */}
      <section className="bg-navy pt-36 pb-20 text-white md:pt-44 md:pb-24">
        <div className="wrap">
          <h1 className="font-sans text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.15] font-bold tracking-[0.06em] text-white uppercase">
            About SKD Group
          </h1>
          <div className="rule-gold mt-4" />
          <p className="mt-4 max-w-3xl font-display text-[clamp(1.25rem,1.9vw,1.7rem)] leading-[1.28] font-medium text-gold">
            A Foundation Built on Confidence.
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75 md:text-[16px]">
            From SKD Propworld&apos;s founding in 2011 to the SKD Group of 2026: fifteen years of
            trusted land consulting, infrastructure advisory, and plotted township development across
            YEIDA, Greater Noida, and Dholera.
          </p>
        </div>
      </section>

      {/* Who We Are — matches homepage About section */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Who We Are"
                title={
                  <>
                    One Group.
                    <br />
                    Two Focused Engines.
                  </>
                }
              />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted md:text-[17px]">
                  Established in 2011, SKD Propworld has built a legacy of trust in land
                  consulting, infrastructure, and plotted township developments, ensuring compliant
                  and high-appreciation investments.
                </p>
                <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted md:text-[17px]">
                  SKD Group brings together property advisory, infrastructure consultancy and plotted
                  township development under one trusted identity. Today, SKD Empire develops the
                  group&apos;s residential townships while SKD Propworld advises clients across
                  residential, commercial and industrial land — from YEIDA and Greater Noida to the
                  Dholera Special Investment Region.
                </p>
                <div className="mt-8 flex flex-wrap gap-5">
                  <Link
                    href="/companies"
                    className="group inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.14em] text-navy uppercase transition hover:text-gold-deep"
                  >
                    Explore Our Companies
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/projects/skd-anandvan"
                    className="group inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.14em] text-gold-deep uppercase transition hover:text-navy"
                  >
                    View SKD Anandvan
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal className="lg:col-span-6" delay={0.1}>
              <ScrollParallax distance={24}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/about-architecture.jpg"
                    alt="Modern architectural facade representing SKD Group"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="mt-5 border-t border-navy/15 pt-4">
                    <blockquote className="font-display text-xl leading-snug text-navy italic md:text-2xl">
                      &ldquo;Trusted real estate &amp; infrastructure consultants — since 2011.&rdquo;
                    </blockquote>
                  </div>
                </figure>
              </ScrollParallax>
            </Reveal>
          </div>

          {/* 4 Stats */}
          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-mist pt-12 md:mt-20 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <CountUp
                  to={s.value}
                  suffix={s.suffix}
                  className="font-display text-4xl font-semibold text-navy md:text-5xl"
                />
                <p className="mt-2 text-[12px] font-bold tracking-[0.14em] text-muted uppercase">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story: 2011 to 2026 */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="Our Journey · 2011 – 2026"
            title="Fifteen Years of Building Trust."
            copy="A timeline of how SKD Propworld grew from a Greater Noida advisory practice in 2011 into SKD Group — uniting land consultancy and plotted township development in 2026."
          />

          <div className="relative mt-14 space-y-6 border-l-2 border-gold/40 pl-6 md:pl-10">
            {storyMilestones.map((item, idx) => (
              <Reveal key={item.period} delay={idx * 0.06}>
                <article className="relative border border-mist bg-white p-7 transition-shadow duration-300 hover:shadow-[0_14px_38px_rgba(20,44,60,0.06)] md:p-9">
                  <span
                    aria-hidden="true"
                    className="absolute top-8 -left-[33px] h-3.5 w-3.5 rounded-full border-2 border-gold bg-navy md:-left-[49px]"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="bg-navy px-3.5 py-1 text-[12px] font-bold tracking-[0.16em] text-gold uppercase">
                      {item.period}
                    </span>
                    <span className="text-[12px] font-semibold tracking-[0.1em] text-gold-deep uppercase">
                      {item.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium text-navy md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted md:text-[16px]">
                    {item.description}
                  </p>
                  <ul className="mt-5 grid gap-2 border-t border-mist pt-4 sm:grid-cols-2">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-[13px] font-medium text-navy">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Strengths & Values */}
      <section className="bg-[#faf8f5] py-20 md:py-28">
        <div className="wrap">
          <SectionHeading
            eyebrow="What Defines Us"
            title="Principles & Core Strengths."
            copy="Every advisory engagement and township development is guided by four core strengths and three enduring principles."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={idx * 0.07}>
                  <div className="h-full border border-mist bg-cream p-7 md:p-8">
                    <span className="flex h-10 w-10 items-center justify-center bg-navy text-gold">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-medium text-navy">{v.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{v.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="border-t border-navy/15 pt-5">
                  <h3 className="text-[13px] font-bold tracking-[0.12em] text-navy uppercase">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Snapshot + CTA */}
      <section className="bg-navy py-16 text-white md:py-20">
        <div className="wrap flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.2em] text-gold uppercase">
              Leadership &amp; Headquarters
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium md:text-4xl">
              Led by {leader.name}.
            </h2>
            <p className="mt-3 text-[15px] text-white/75">{site.office}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/leadership"
              className="inline-flex items-center gap-2 border border-gold px-6 py-3.5 text-[12px] font-bold tracking-[0.14em] text-gold uppercase transition hover:bg-gold hover:text-navy"
            >
              Meet Our Leadership
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold px-6 py-3.5 text-[12px] font-bold tracking-[0.14em] text-navy uppercase transition hover:bg-white"
            >
              Contact Us
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
