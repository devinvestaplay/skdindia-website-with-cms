import Image from 'next/image';

interface SkdLogoProps {
  className?: string;
  priority?: boolean;
}

/** The supplied SKD Group artwork, including its wordmark and tagline. */
export default function SkdLogo({ className, priority = false }: SkdLogoProps) {
  return (
    <span className={`inline-flex w-[180px] shrink-0 items-center ${className ?? ''}`}>
      <Image
        src="/images/logo.png"
        alt="SKD Group — Building Today. Shaping Tomorrow."
        width={1536}
        height={1024}
        priority={priority}
        className="h-auto w-full object-contain"
      />
    </span>
  );
}
