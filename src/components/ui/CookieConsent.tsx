'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'skd-cookie-consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return;
    } catch {
      // Ignore storage access errors.
    }
    const timer = window.setTimeout(() => setVisible(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage access errors.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-md rounded-sm border border-gold/35 bg-white/95 p-5 text-navy shadow-[0_18px_48px_rgba(14,33,45,0.18)] backdrop-blur-xl sm:right-6 sm:bottom-6 sm:left-auto"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-navy text-gold">
            <Cookie className="h-4 w-4" />
          </span>
          <p className="text-[12px] font-bold tracking-[0.14em] text-navy uppercase">
            Cookie Notice
          </p>
        </div>
        <button
          type="button"
          aria-label="Close cookie notice"
          onClick={() => handleChoice('essential')}
          className="rounded-sm p-1 text-muted transition hover:text-navy"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-3 text-[13px] leading-relaxed text-muted">
        We use essential cookies to ensure smooth site performance and remember your preferences.
        Read our{' '}
        <Link href="/privacy-policy" className="font-semibold text-gold-deep underline underline-offset-4 hover:text-navy">
          Privacy Policy
        </Link>
        .
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="border border-navy/25 px-4 py-2 text-[11px] font-bold tracking-[0.12em] text-navy uppercase transition hover:border-navy"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="bg-navy px-5 py-2 text-[11px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-gold hover:text-navy"
        >
          Allow Cookies
        </button>
      </div>
    </aside>
  );
}
