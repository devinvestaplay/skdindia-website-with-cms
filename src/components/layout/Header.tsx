'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import gsap from 'gsap';
import SkdLogo from '@/components/logo/SkdLogo';
import { navItems, site, DHOLERA_URL } from '@/data/navigation';
import { prefersReducedMotion } from '@/lib/motion';

function normalizePath(href: string): string {
  if (href === '/') return '/';
  return href.replace(/\/+$/, '');
}

export default function Header() {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname || '/');
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [open, setOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastScroll = Math.max(0, window.scrollY);
    let travel = 0;
    let direction = 0;
    setScrolled(lastScroll > 40);

    const updateProgress = (scrollY: number) => {
      const bar = progressRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    updateProgress(lastScroll);

    const onScroll = () => {
      const nextScroll = Math.max(0, window.scrollY);
      setScrolled(nextScroll > 40);
      updateProgress(nextScroll);
      const delta = nextScroll - lastScroll;
      lastScroll = nextScroll;
      if (nextScroll <= 100) {
        setVisible(true);
        travel = 0;
        return;
      }
      if (Math.abs(delta) < 1) return;
      const nextDirection = Math.sign(delta);
      travel = nextDirection === direction ? travel + Math.abs(delta) : Math.abs(delta);
      direction = nextDirection;
      if (travel >= (direction > 0 ? 32 : 12)) {
        const focused = header.current?.querySelector(':focus-visible');
        if (!focused) {
          setVisible(direction < 0);
          if (direction > 0) setOpenDrop(null);
        }
        travel = 0;
      }
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      if (event.clientY <= 48) setVisible(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  // Subtle GSAP entrance for header items.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = header.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-nav-anim]',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.045, ease: 'power3.out', delay: 0.15 },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close mobile menu and dropdowns on route change.
  useEffect(() => {
    setOpen(false);
    setOpenDrop(null);
  }, [pathname]);

  const solid = scrolled || open;

  return (
    <>
      <header
        ref={header}
        style={{ transform: visible || open ? 'translateY(0)' : 'translateY(calc(-100% - 2px))' }}
        onFocusCapture={() => setVisible(true)}
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-2xl transition-[transform,background-color,box-shadow,border-color] duration-300 ease-out motion-reduce:transition-none ${visible || open ? 'translate-y-0' : '-translate-y-full'
          } ${solid
            ? 'border-gold/30 bg-white/80 shadow-[0_10px_36px_rgba(14,33,45,0.16)]'
            : 'border-white/40 bg-white/55 shadow-[0_4px_24px_rgba(14,33,45,0.1)]'
          }`}
      >
        <div className="wrap flex items-center justify-between gap-4 py-3.5">
          <Link href="/" aria-label="SKD Group — home" className="shrink-0" data-nav-anim>
            <SkdLogo priority className="max-w-[116px] transition-transform duration-300 hover:scale-[1.03]" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex xl:gap-6">
            {navItems.map((item) => {
              const isActive =
                !item.external &&
                (currentPath === normalizePath(item.href) ||
                  item.children?.some((c) => !c.external && currentPath === normalizePath(c.href)));
              const isDropOpen = openDrop === item.label;

              return (
                <div
                  key={item.label}
                  data-nav-anim
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDrop(item.label)}
                  onMouseLeave={() => setOpenDrop(null)}
                >
                  {item.children ? (
                    <button
                      type="button"
                      aria-expanded={isDropOpen}
                      onClick={() => setOpenDrop(isDropOpen ? null : item.label)}
                      className={`group relative flex items-center gap-1 py-1.5 whitespace-nowrap text-[13px] font-bold tracking-[0.08em] uppercase transition-colors duration-200 ${isActive || isDropOpen ? 'text-[#7d6233]' : 'text-navy-deep hover:text-[#7d6233]'
                        }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ease-out ${isDropOpen ? 'rotate-180 text-gold-deep' : ''
                          }`}
                      />
                      <span
                        className={`absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-gold-deep transition-transform duration-300 ease-out ${isActive || isDropOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      className={`group relative inline-flex items-center py-1.5 whitespace-nowrap text-[13px] font-bold tracking-[0.08em] uppercase transition-colors duration-200 ${item.label === 'Explore Dholera'
                        ? 'text-[#7d6233] hover:text-navy-deep'
                        : isActive
                          ? 'text-[#7d6233]'
                          : 'text-navy-deep hover:text-[#7d6233]'
                        }`}
                    >
                      <span>{item.label}</span>
                      {item.external && (
                        <ArrowUpRight className="ml-1 inline h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      )}
                      <span
                        className={`absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-gold-deep transition-transform duration-300 ease-out ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                      />
                    </Link>
                  )}

                  {item.children && (
                    <div
                      className={`absolute top-full left-1/2 z-50 w-64 -translate-x-1/2 pt-3.5 transition-all duration-250 ease-out ${isDropOpen
                        ? 'pointer-events-auto translate-y-0 opacity-100'
                        : 'pointer-events-none -translate-y-2 opacity-0'
                        }`}
                    >
                      <div className="overflow-hidden rounded-sm border border-gold/30 bg-white/95 shadow-[0_20px_50px_rgba(14,33,45,0.16)] backdrop-blur-xl">
                        {item.children.map((child) => {
                          const childActive = !child.external && currentPath === normalizePath(child.href);
                          return (
                            <Link
                              key={child.label}
                              href={child.href}
                              target={child.external ? '_blank' : undefined}
                              rel={child.external ? 'noreferrer' : undefined}
                              onClick={() => setOpenDrop(null)}
                              className={`group flex items-center justify-between border-b border-navy/5 px-5 py-3 text-[13px] font-semibold transition-all duration-200 last:border-b-0 hover:bg-cream hover:pl-6 hover:text-gold-deep ${childActive ? 'bg-cream text-gold-deep' : 'text-navy'
                                }`}
                            >
                              <span>{child.label}</span>
                              {child.external && (
                                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex" data-nav-anim>
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap text-[13px] font-bold text-navy-deep transition-colors duration-200 hover:text-[#7d6233] 2xl:flex"
            >
              <Phone className="h-4 w-4 text-[#7d6233]" />
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="relative overflow-hidden border border-navy px-4 py-2.5 whitespace-nowrap text-[11px] font-bold tracking-[0.14em] text-navy uppercase transition-all duration-300 hover:bg-navy hover:text-white hover:shadow-[0_0_24px_rgba(20,44,60,0.2)] xl:px-5 xl:text-[12px]"
            >
              Enquire Now
            </Link>
          </div>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-sm p-1.5 text-navy transition-colors hover:text-gold-deep lg:hidden"
          >
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Scroll progress hairline */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-gold via-[#e2c994] to-gold will-change-transform"
        />
      </header>

      {/* Mobile full-height overlay */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-40 overflow-y-auto bg-navy pt-28 pb-10 transition-all duration-350 ease-out lg:hidden ${open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
          }`}
      >
        <nav aria-label="Mobile" className="wrap flex flex-col gap-1">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-white/10">
              {item.children ? (
                <>
                  <button
                    type="button"
                    aria-expanded={openDrop === item.label}
                    onClick={() => setOpenDrop(openDrop === item.label ? null : item.label)}
                    className="flex w-full items-center justify-between py-4 text-left font-display text-2xl text-white transition-colors hover:text-gold"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${openDrop === item.label ? 'rotate-180 text-gold' : ''
                        }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-out ${openDrop === item.label ? 'max-h-60 pb-4 pl-2 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        target={child.external ? '_blank' : undefined}
                        rel={child.external ? 'noreferrer' : undefined}
                        onClick={() => setOpen(false)}
                        className="block py-2 text-[15px] text-white/85 transition-colors hover:text-gold"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  onClick={() => setOpen(false)}
                  className={`block py-4 font-display text-2xl transition-colors hover:text-gold ${item.label === 'Explore Dholera' ? 'text-gold' : 'text-white'
                    }`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <a
            href={DHOLERA_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-6 bg-gold px-6 py-4 text-center text-sm font-bold tracking-[0.14em] text-navy uppercase transition-colors hover:bg-white"
          >
            Explore Dholera — SKD Anandvan
          </a>
          <a
            href={site.phoneHref}
            className="mt-3 border border-white/30 px-6 py-4 text-center text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
          >
            Call {site.phone}
          </a>
        </nav>
      </div>
    </>
  );
}
