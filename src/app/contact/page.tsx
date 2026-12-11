import type { Metadata } from 'next';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import Enquiry from '@/components/sections/Enquiry';
import { Reveal } from '@/lib/motion';
import { site } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact SKD Group — corporate enquiries, project enquiries and business partnerships. Greater Noida office, phone and email.',
  alternates: { canonical: 'https://www.skdindia.com/contact/' },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white md:pt-44 md:pb-24">
        <div className="wrap">
          <h1 className="font-sans text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.15] font-bold tracking-[0.06em] text-white uppercase">
            Contact
          </h1>
          <div className="rule-gold mt-4" />
          <p className="mt-4 max-w-3xl font-display text-[clamp(1.25rem,1.9vw,1.7rem)] leading-[1.28] font-medium text-gold">
            Let&apos;s Build the Future Together.
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75 md:text-[16px]">
            For project enquiries, business partnerships, or site visits across YEIDA, Greater
            Noida, and Dholera — reach our corporate office below or start a conversation on
            WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-[#faf8f5] py-16 md:py-24">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-3">
            <Reveal>
              <a
                href={site.phoneHref}
                className="group flex h-full flex-col border border-mist bg-cream p-7 transition hover:border-gold"
              >
                <span className="flex h-10 w-10 items-center justify-center bg-navy text-gold">
                  <Phone className="h-5 w-5" />
                </span>
                <p className="mt-5 text-[11px] font-bold tracking-[0.16em] text-gold-deep uppercase">
                  Call Us
                </p>
                <p className="mt-2 font-display text-2xl font-medium text-navy transition group-hover:text-gold-deep">
                  {site.phone}
                </p>
                <p className="mt-2 text-[14px] text-muted">
                  Speak directly with our advisory desk for plot availability and site visits.
                </p>
              </a>
            </Reveal>

            <Reveal delay={0.07}>
              <a
                href={`mailto:${site.email}`}
                className="group flex h-full flex-col border border-mist bg-cream p-7 transition hover:border-gold"
              >
                <span className="flex h-10 w-10 items-center justify-center bg-navy text-gold">
                  <Mail className="h-5 w-5" />
                </span>
                <p className="mt-5 text-[11px] font-bold tracking-[0.16em] text-gold-deep uppercase">
                  Email Us
                </p>
                <p className="mt-2 font-display text-2xl font-medium break-all text-navy transition group-hover:text-gold-deep">
                  {site.email}
                </p>
                <p className="mt-2 text-[14px] text-muted">
                  Send project enquiries, partnership proposals, or documentation requests.
                </p>
              </a>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex h-full flex-col border border-mist bg-cream p-7">
                <span className="flex h-10 w-10 items-center justify-center bg-navy text-gold">
                  <MapPin className="h-5 w-5" />
                </span>
                <p className="mt-5 text-[11px] font-bold tracking-[0.16em] text-gold-deep uppercase">
                  Corporate Headquarters
                </p>
                <p className="mt-2 text-[15px] leading-relaxed font-medium text-navy">
                  {site.office}
                </p>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] text-gold-deep uppercase transition hover:text-navy"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Enquiry />
    </>
  );
}
