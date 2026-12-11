import { Reveal } from '@/lib/motion';

export default function SectionHeading({
  eyebrow,
  title,
  copy,
  dark = false,
  align = 'left',
}: {
  eyebrow: string;
  title: React.ReactNode;
  copy?: string;
  dark?: boolean;
  align?: 'left' | 'center';
}) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <p
        className={`font-sans text-[clamp(1.5rem,2.4vw,2.15rem)] leading-[1.15] font-bold tracking-[0.06em] uppercase ${
          dark ? 'text-white' : 'text-navy'
        }`}
      >
        {eyebrow}
      </p>
      <div className={`rule-gold mt-4 ${align === 'center' ? 'mx-auto' : ''}`} />
      <h2
        className={`mt-4 font-display text-[clamp(1.2rem,1.75vw,1.55rem)] leading-[1.25] font-medium ${
          dark ? 'text-gold' : 'text-gold-deep'
        }`}
      >
        {title}
      </h2>
      {copy && (
        <p
          className={`mt-4 max-w-2xl text-[15px] leading-relaxed md:text-[16px] ${
            dark ? 'text-white/70' : 'text-muted'
          } ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {copy}
        </p>
      )}
    </Reveal>
  );
}
