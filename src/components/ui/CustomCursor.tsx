'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';

type CursorVariant = 'default' | 'interactive' | 'explore';

/**
 * Luxury desktop cursor: instant gold center dot + smooth GSAP-eased
 * trailing ring that adapts when hovering links, buttons, tabs, or cards.
 * Disabled automatically on touch devices and when reduced-motion is preferred.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer || prefersReducedMotion()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add('has-custom-cursor');

    let visible = false;
    let currentVariant: CursorVariant = 'default';

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    const applyVariant = (next: CursorVariant) => {
      if (next === currentVariant) return;
      currentVariant = next;

      if (next === 'explore') {
        gsap.to(ring, {
          width: 64,
          height: 64,
          borderColor: 'rgba(183, 154, 103, 0.95)',
          backgroundColor: 'rgba(20, 44, 60, 0.85)',
          duration: 0.25,
          ease: 'power3.out',
        });
        gsap.to(dot, { scale: 0, duration: 0.2 });
        if (label) gsap.to(label, { opacity: 1, scale: 1, duration: 0.2 });
      } else if (next === 'interactive') {
        gsap.to(ring, {
          width: 44,
          height: 44,
          borderColor: 'rgba(183, 154, 103, 0.9)',
          backgroundColor: 'rgba(183, 154, 103, 0.14)',
          duration: 0.25,
          ease: 'power3.out',
        });
        gsap.to(dot, { scale: 0.65, backgroundColor: '#b79a67', duration: 0.2 });
        if (label) gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.15 });
      } else {
        gsap.to(ring, {
          width: 30,
          height: 30,
          borderColor: 'rgba(183, 154, 103, 0.7)',
          backgroundColor: 'transparent',
          duration: 0.25,
          ease: 'power3.out',
        });
        gsap.to(dot, { scale: 1, backgroundColor: '#b79a67', duration: 0.2 });
        if (label) gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.15 });
      }
    };

    const resolveVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('[data-cursor="explore"]')) return 'explore';
      if (target.closest('a, button, [role="tab"], [role="button"], label, summary, [data-cursor="pointer"]')) {
        return 'interactive';
      }
      return 'default';
    };

    const onMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
      }
      gsap.set(dot, { x: e.clientX, y: e.clientY });
      ringX(e.clientX);
      ringY(e.clientY);
      applyVariant(resolveVariant(e.target));
    };

    const onDown = () => {
      gsap.to(ring, { scale: 0.85, duration: 0.12, ease: 'power2.out' });
      gsap.to(dot, { scale: 1.35, duration: 0.12, ease: 'power2.out' });
    };

    const onUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.22, ease: 'power3.out' });
      gsap.to(dot, {
        scale: currentVariant === 'explore' ? 0 : currentVariant === 'interactive' ? 0.65 : 1,
        duration: 0.22,
        ease: 'power3.out',
      });
    };

    const onLeave = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex h-[30px] w-[30px] items-center justify-center rounded-full border border-gold/70 will-change-transform"
      >
        <span
          ref={labelRef}
          className="text-[9px] font-bold tracking-[0.18em] text-gold uppercase opacity-0"
        >
          View
        </span>
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-gold shadow-[0_0_8px_rgba(183,154,103,0.75)] will-change-transform"
      />
    </div>
  );
}
