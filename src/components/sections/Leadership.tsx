'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Reveal, prefersReducedMotion } from '@/lib/motion';
import { chairman as localChairman, type Leader } from '@/data/leadership';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Leadership({ chairman }: { chairman?: Leader }) {
  // CMS data arrives as a prop from the server page; without it the local
  // data in src/data/leadership.ts is used (see src/lib/content.ts).
  const leader = chairman ?? localChairman;
  const root = useRef<HTMLElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current;
    if (!el) return;
    const scope: HTMLElement = el;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        photo.current,
        { clipPath: 'inset(0 100% 0 0)', x: -40 },
        {
          clipPath: 'inset(0 0% 0 0)',
          x: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
        },
      );
      const split = new SplitText(heading.current, { type: 'lines', mask: 'lines' });
      gsap.fromTo(
        split.lines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="bg-[#faf8f5] py-20 text-navy md:py-28">
      <div className="wrap grid items-start gap-12 lg:grid-cols-12 lg:gap-20">
        <div ref={photo} className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-t-[50%] rounded-b-[5px] shadow-[0_28px_50px_rgba(20,44,60,0.18)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={leader.photo}
              alt="Er. Pawan Mishra, Founder & Chairman, SKD Group"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="hidden">
              <p className="text-[12px] font-bold tracking-[0.16em] uppercase">{leader.name}</p>
              <p className="text-[12px] opacity-80">{leader.designation}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:py-10">
          <p className="font-sans text-[clamp(1.5rem,2.4vw,2.15rem)] leading-[1.15] font-bold tracking-[0.06em] text-navy uppercase">
            Meet the Founder
          </p>
          <div className="rule-gold mt-4" />
          <h2
            ref={heading}
            className="mt-4 font-display text-[clamp(1.2rem,1.75vw,1.55rem)] leading-[1.25] font-medium text-gold-deep"
          >
            The vision behind SKD Group.
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-2xl text-[17px] leading-[1.8] text-[#52615a] md:text-[19px]">
              {leader.bio}
            </p>
            <blockquote className="mt-8 border-l-2 border-gold pl-6 font-display text-[clamp(1.4rem,2vw,1.8rem)] leading-snug text-navy italic">
              &ldquo;{leader.quote}&rdquo;
            </blockquote>
            <p className="mt-3 pl-6 text-[12px] tracking-wide text-navy/60">{leader.quoteNote}</p>

            <div className="mt-8">
              <p className="font-display text-3xl italic text-[#a78332]">{leader.name}</p>
              <p className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-navy/70 uppercase">{leader.designation}</p>
            </div>
            <div className="mt-8">
              <p className="text-[12px] font-bold tracking-[0.18em] text-gold uppercase">
                Areas of work
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-navy/80">
                {leader.areasOfWork.map((a, i) => (
                  <span key={a}>
                    {i > 0 && (
                      <span aria-hidden="true" className="mx-2 text-gold">
                        /
                      </span>
                    )}
                    {a}
                  </span>
                ))}
              </p>
            </div>

            <Link
              href="/leadership"
              className="group mt-10 inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.14em] text-gold uppercase transition hover:text-navy"
            >
              Meet Our Leadership
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
