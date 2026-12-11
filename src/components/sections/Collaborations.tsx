import SectionHeading from '@/components/ui/SectionHeading';
import { Reveal } from '@/lib/motion';
import { getCollaborations } from '@/lib/content';

/**
 * Collaborations marquee — Omaxe and Godrej Properties are confirmed
 * collaborators (Rohit, 2026-12-05). No logo files exist yet, so names render
 * as elegant serif wordmarks (Cormorant, monochrome) — never a fabricated
 * logo image, never a downloaded trademarked logo. When real logo files are
 * supplied, set `logo` in src/data/collaborations.ts and the marquee renders
 * the image instead. No relationship type is claimed for any collaborator.
 *
 * Continuous scroll, pause on hover/focus, reduced-motion aware. Duplicated
 * track items are aria-hidden so screen readers do not hear names twice.
 */
export default async function Collaborations() {
  // CMS data when CMS_API_URL is set, otherwise the local data in
  // src/data/collaborations.ts (see src/lib/content.ts).
  const collaborations = await getCollaborations();
  const verified = collaborations.filter((c) => c.verified && c.approved);

  return (
    <section className="overflow-hidden bg-[#faf8f5] py-20 md:py-24">
      <div className="wrap">
        <SectionHeading
          align="center"
          eyebrow="Our Professional Network"
          title="Relationships Built on Trust."
          copy="The organisations SKD Group works with."
        />
      </div>

      {verified.length === 0 ? (
        <Reveal delay={0.08}>
          <div className="wrap mt-12 text-center">
            <p className="text-[12px] font-bold tracking-[0.18em] text-muted uppercase">
              Partner names appear here once each relationship and logo permission is verified.
            </p>
          </div>
        </Reveal>
      ) : (
        <div
          className="marquee relative mt-12 overflow-hidden border-y border-mist py-10"
          role="region"
          aria-label="Collaborations"
        >
          <div className="marquee-track flex w-max items-center gap-12 pr-12">
            {[...verified, ...verified, ...verified, ...verified].map((c, i) => (
              <span
                key={`${c.id}-${i}`}
                aria-hidden={i >= verified.length}
                className="flex items-center gap-12"
              >
                {c.logo && !c.wordmark ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.logo}
                    alt={i < verified.length ? c.name : ''}
                    className="h-12 w-auto max-w-[180px] object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                  />
                ) : (
                  <span className="font-display text-4xl font-medium whitespace-nowrap text-navy md:text-5xl">
                    {c.name}
                  </span>
                )}
                <span aria-hidden="true" className="font-display text-3xl font-light text-gold/70">
                  /
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
