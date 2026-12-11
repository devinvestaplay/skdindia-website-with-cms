import SkdLogo from '@/components/logo/SkdLogo';

/**
 * Initial loading screen. Rendered server-side in the root layout so it is
 * present in the first HTML paint. A small inline script in the layout
 * dismisses it (min ~1.1s, hard fail-safe ~3.5s, reduced-motion aware) —
 * it disappears even if React fails to hydrate.
 */
export default function Preloader() {
  return (
    <div id="skd-preloader" role="status" aria-label="Loading SKD Group website">
      <div className="relative flex h-56 w-56 items-center justify-center">
        <svg className="preloader-ring absolute inset-0 h-full w-full" viewBox="0 0 160 160" aria-hidden="true">
          <circle className="track" cx="80" cy="80" r="70" />
          <circle className="prog" cx="80" cy="80" r="70" />
        </svg>
        <SkdLogo priority className="relative max-w-[160px]" />
      </div>
      <p className="text-[11px] font-semibold tracking-[0.4em] text-navy/70 uppercase">
        SKD India
      </p>
    </div>
  );
}
