'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/services', label: 'Services' },
  { href: '/packages', label: 'Packages' },
  { href: '/availability', label: 'Availability' },
  { href: '/contact', label: 'Contact' },
];

const SECONDARY_MOBILE_LINKS = [
  { href: '/estimator', label: 'Price Estimator' },
  { href: '/booking', label: 'Start Booking' },
  { href: '/album-tracking', label: 'Album Delivery' },
  { href: '/admin', label: 'Demo Admin' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border-b no-print',
        scrolled
          ? 'bg-[#F8F6F1]/82 backdrop-blur-lg border-[#D8CFC0] shadow-[0_8px_28px_rgba(25,25,25,0.06)]'
          : 'bg-[#F8F6F1] border-[#EAE4DA]/80 shadow-none'
      )}
    >
      <div
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          scrolled ? 'h-[58px]' : 'h-16'
        )}
      >
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          href="/"
          className="font-editorial text-2xl sm:text-[26px] font-semibold tracking-[0.18em] text-[#191919] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A69] rounded-sm"
        >
          LUMORA
        </Link>

        {/* Zone 2: Primary Navigation Links with smooth underline micro-interactions */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'group relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A69] rounded-sm',
                  active ? 'text-[#191919]' : 'text-[#5F5A53] hover:text-[#191919]'
                )}
              >
                {link.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B89A69]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#B89A69]/75 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/availability"
            className="lux-btn hidden sm:inline-flex items-center justify-center rounded-full bg-[#191919] px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] whitespace-nowrap shrink-0"
          >
            Check Availability
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#EAE4DA] text-[#191919] hover:bg-[#EAE4DA] transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A69]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 60, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -60, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Glassmorphism Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#EAE4DA] bg-[#F8F6F1]/92 backdrop-blur-lg"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.025 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'py-2.5 text-base font-editorial tracking-wide border-b border-[#EAE4DA]/60 flex items-center justify-between transition-colors',
                        active ? 'text-[#191919] font-semibold' : 'text-[#5F5A53] hover:text-[#191919]'
                      )}
                    >
                      <span>{link.label}</span>
                      {active && <span className="text-xs font-sans text-[#B89A69]">Current</span>}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-4 grid grid-cols-2 gap-2">
                {SECONDARY_MOBILE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 px-3 rounded-md border border-[#EAE4DA] bg-white/60 text-xs font-medium text-[#191919] text-center hover:bg-[#EAE4DA] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <Link
                href="/availability"
                onClick={() => setMobileOpen(false)}
                className="lux-btn mt-4 inline-flex items-center justify-center rounded-full bg-[#191919] px-5 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1]"
              >
                Check Availability
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
