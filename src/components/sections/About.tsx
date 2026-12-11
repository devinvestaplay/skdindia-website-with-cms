import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { CountUp, Reveal, ScrollParallax } from '@/lib/motion';

const stats = [
  { value: 15, suffix: '+', label: 'Years of experience' },
  { value: 5000, suffix: '+', label: 'Clients served' },
  { value: 100, suffix: '+', label: 'Projects' },
  { value: 100, suffix: '%', label: 'Transparency' },
];

/** The four brochure p. 2 cards — verified SKD Propworld strengths. */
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

export default function About() {
  return (
    <section className="bg-[#faf8f5] py-20 md:py-28">
      <div className="wrap">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Who We Are"
              title={
                <>
                  A Foundation Built
                  <br />
                  on Confidence.
                </>
              }
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted md:text-[17px]">
                Established in 2011, SKD Propworld has built a legacy of trust in land
                consulting, infrastructure, and plotted township developments, ensuring
                compliant and high-appreciation investments.
              </p>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted md:text-[17px]">
                SKD Group brings together property advisory, infrastructure consultancy and
                plotted township development under one trusted identity. Today, SKD Empire
                develops the group&apos;s residential townships while SKD Propworld advises
                clients across residential, commercial and industrial land — from YEIDA and
                Greater Noida to the Dholera Special Investment Region.
              </p>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.14em] text-navy uppercase transition hover:text-gold-deep"
              >
                Discover Our Legacy
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <ScrollParallax distance={24}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/about-architecture.jpg"
                  alt="Modern architectural facade"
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

        {/* The four verified strengths from the brochure (p. 2). */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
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

        {/* Oversized serif numerals, separated by thin diagonal slashes — the
            group's track record since 2011, presented as published. */}
        <div>
          <div className="mt-16 border-y border-navy/15 py-10 md:mt-20 md:py-12">
            <dl className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
              {stats.map((s, i) => (
                <div key={s.label} className="flex flex-1 items-start gap-6 sm:gap-8">
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden font-display text-6xl leading-none font-light text-gold/60 sm:block md:text-7xl"
                    >
                      /
                    </span>
                  )}
                  <div>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-display text-6xl leading-none font-medium text-navy md:text-7xl">
                      <CountUp to={s.value} suffix={s.suffix} />
                    </dd>
                    <dd className="mt-3 text-[12px] font-semibold tracking-[0.16em] text-muted uppercase">
                      {s.label}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
