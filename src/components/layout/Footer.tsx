import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import SkdLogo from '@/components/logo/SkdLogo';
import { getCompanies, getFeaturedProjects } from '@/lib/content';
import { site, DHOLERA_URL } from '@/data/navigation';
import { Reveal } from '@/lib/motion';

export default async function Footer() {
  // CMS data when CMS_API_URL is set, otherwise the local data in src/data/
  // (see src/lib/content.ts).
  const [companies, featuredProjects] = await Promise.all([getCompanies(), getFeaturedProjects()]);
  return (
    <footer className="bg-[#faf8f5] text-navy">
      <div className="wrap pt-16 pb-8 md:pt-20">
        <div className="mb-16 border-t border-navy/10 md:mb-20" />
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SkdLogo />
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
                SKD Group is the corporate home of SKD Empire and SKD Propworld — a unified
                presence for the people, companies, partnerships and developments shaping
                meaningful real estate opportunities since 2011.
              </p>
              <p className="mt-6 text-[13px] leading-relaxed text-muted/85">
                Registered office:
                <br />
                {site.office}
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="eyebrow text-gold-deep">Group Companies</h3>
              <ul className="mt-5 space-y-3 text-[14px] font-medium">
                {companies.map((c) => (
                  <li key={c.id}>
                    <a
                      href={c.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-navy/85 transition hover:text-gold-deep"
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
                <li>
                  <Link href="/companies" className="text-navy/85 transition hover:text-gold-deep">
                    All Companies
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="eyebrow text-gold-deep">Featured Projects</h3>
              <ul className="mt-5 space-y-3 text-[14px] font-medium">
                {featuredProjects
                  .filter((p) => p.real)
                  .map((p) => (
                    <li key={p.id}>
                      <Link
                        href={p.href}
                        className="inline-flex items-center gap-1 text-navy/85 transition hover:text-gold-deep"
                      >
                        {p.title}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </Link>
                    </li>
                  ))}
                <li>
                  <a
                    href={DHOLERA_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-navy/85 transition hover:text-gold-deep"
                  >
                    Explore Dholera
                  </a>
                </li>
                <li>
                  <Link href="/projects" className="text-navy/85 transition hover:text-gold-deep">
                    All Projects
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="eyebrow text-gold-deep">Explore</h3>
              <ul className="mt-5 space-y-3 text-[14px] font-medium">
                <li>
                  <Link href="/about" className="text-navy/85 transition hover:text-gold-deep">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/leadership" className="text-navy/85 transition hover:text-gold-deep">
                    Leadership
                  </Link>
                </li>
                <li>
                  <Link href="/delivered-projects" className="text-navy/85 transition hover:text-gold-deep">
                    Delivered Projects
                  </Link>
                </li>
                <li>
                  <Link href="/testimonials" className="text-navy/85 transition hover:text-gold-deep">
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link href="/collaborations" className="text-navy/85 transition hover:text-gold-deep">
                    Collaborations
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-navy/85 transition hover:text-gold-deep">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="eyebrow text-gold-deep">Contact</h3>
              <ul className="mt-5 space-y-4 text-[14px] font-medium text-navy/85">
                <li>
                  <a href={site.phoneHref} className="flex items-start gap-2.5 transition hover:text-gold-deep">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="flex items-start gap-2.5 transition hover:text-gold-deep">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                    {site.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                  <span>
                    7th &amp; 8th Floor, Kaisons Alpha Square, Alpha 1 Commercial Belt, Greater
                    Noida, UP 201308
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col gap-4 border-t border-navy/10 pt-6 text-[13px] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} SKD Group. All rights reserved. · This website is
            managed by <span className="font-semibold text-navy">Investaplay Studios</span>.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="transition hover:text-gold-deep">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition hover:text-gold-deep">
              Disclaimer
            </Link>
            <span>www.skdindia.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
