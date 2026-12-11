import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function InterimPage({
  eyebrow,
  title,
  copy,
  children,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white md:pt-44 md:pb-24">
        <div className="wrap">
          <h1 className="font-sans text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.15] font-bold tracking-[0.06em] text-white uppercase">
            {eyebrow}
          </h1>
          <div className="rule-gold mt-4" />
          <p className="mt-4 max-w-3xl font-display text-[clamp(1.25rem,1.9vw,1.7rem)] leading-[1.28] font-medium text-gold">
            {title}
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75 md:text-[16px]">
            {copy}
          </p>
        </div>
      </section>
      <section className="bg-[#faf8f5] py-16 md:py-20">
        <div className="wrap">
          <div className="max-w-3xl rounded-sm border border-mist bg-white p-8 md:p-10">
            <p className="text-[11px] font-bold tracking-[0.14em] text-gold-deep uppercase">
              Phase 4 — Full page in progress
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              This page is part of the SKD India corporate website. The full content — verified
              from SKD Group records — arrives in Phase 4. The homepage prototype is complete;
              inner pages are being built in the same design system.
            </p>
            {children}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-[12px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-gold hover:text-navy"
              >
                Back to Home
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 border border-navy/25 px-6 py-3 text-[12px] font-bold tracking-[0.12em] text-navy uppercase transition hover:border-gold hover:text-gold-deep"
              >
                Enquire
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
