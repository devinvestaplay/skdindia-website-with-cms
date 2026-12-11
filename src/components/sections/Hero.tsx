'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { prefersReducedMotion } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Corporate cinematic hero. Full-screen representative architectural imagery,
 * understated text entrance, slow background scale + scroll parallax.
 * No property-search widget — corporate positioning first.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current;
    if (!el) return;
    const scope: HTMLElement = el;
    let started = false;
    let observer: MutationObserver | null = null;
    const fallback = window.setTimeout(startIntro, 4000);

    function startIntro() {
      if (started) return;
      started = true;
      window.clearTimeout(fallback);
      observer?.disconnect();
      gsap.context(() => {
        const split = new SplitText(heading.current, { type: 'lines', mask: 'lines' });
        gsap.fromTo(
          split.lines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: 'power3.out',
            delay: 0.1,
            onComplete: () => {
              // Ensure descenders (g, p, y) are never clipped after the reveal.
              split.masks?.forEach((m) => {
                if (m instanceof HTMLElement) m.style.overflow = 'visible';
              });
            },
          },
        );
        gsap.fromTo(
          '[data-hero-fade]',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 0.6, ease: 'power3.out' },
        );
      }, scope);
    }

    // Scroll-linked background scale can be set up immediately.
    const mediaCtx = gsap.context(() => {
      gsap.fromTo(
        media.current,
        { scale: 1.12 },
        {
          scale: 1,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: scope, start: 'top top', end: 'bottom top', scrub: 0.6 },
        },
      );
    }, scope);

    // Start the text entrance once the preloader has lifted.
    const preloader = document.getElementById('skd-preloader');
    if (!preloader || preloader.classList.contains('done')) {
      startIntro();
    } else {
      observer = new MutationObserver(() => {
        if (preloader.classList.contains('done')) startIntro();
      });
      observer.observe(preloader, { attributes: true, attributeFilter: ['class'] });
    }

    return () => {
      window.clearTimeout(fallback);
      observer?.disconnect();
      mediaCtx.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy">
      <div ref={media} className="absolute inset-0 will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-architecture.jpg"
          alt="Modern corporate architecture at dusk"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="wrap relative z-10 pt-40 pb-36 md:pb-40">
        <div className="hero-glass max-w-5xl p-6 sm:p-8 lg:p-10">
        <p data-hero-fade className="eyebrow text-navy/80">
          Welcome to SKD Group
        </p>
        <h1
          ref={heading}
          className="mt-5 max-w-5xl font-sans text-[clamp(2.5rem,5.2vw,5rem)] leading-[1.18] font-normal tracking-[-0.025em] text-navy"
        >
          Building Trust.
          <br />
          Shaping Tomorrow.
        </h1>
        <p
          data-hero-fade
          className="mt-6 max-w-xl text-[17px] font-medium leading-relaxed text-navy md:text-[19px]"
        >
          A collective vision for meaningful real estate opportunities and lasting relationships —
          from the companies, people and developments of the SKD Group.
        </p>
        <div data-hero-fade className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 border border-white/70 bg-white px-7 py-3.5 text-[13px] font-bold tracking-[0.12em] text-navy uppercase transition hover:bg-gold"
          >
            Explore Our Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 border border-navy/50 bg-white/20 px-7 py-3.5 text-[13px] font-bold tracking-[0.12em] text-navy uppercase transition hover:border-navy hover:bg-white/40"
          >
            Discover Our Group
          </Link>
        </div>
        <div data-hero-fade className="mt-10 flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] text-navy/80 uppercase">
          <ChevronDown className="h-4 w-4 animate-bounce text-gold" />
          Scroll to explore
        </div>
        </div>
      </div>
      <nav aria-label="Explore SKD" className="absolute inset-x-0 bottom-0 z-10 border-t border-white/25 bg-black/20 backdrop-blur-md">
        <div className="wrap grid grid-cols-3 divide-x divide-white/20">
          {[
            { label: 'Our companies', href: '#group-companies' },
            { label: 'Our developments', href: '#developments' },
            { label: 'YEIDA portfolio', href: '#delivered-projects' },
          ].map((item) => (
            <a key={item.href} href={item.href} className="group flex items-center justify-between gap-2 px-3 py-6 text-[10px] font-semibold tracking-[0.12em] text-white uppercase transition hover:bg-white/10 sm:px-6 sm:text-xs md:py-8">
              {item.label}<ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </a>
          ))}
        </div>
      </nav>
    </section>
  );
}
