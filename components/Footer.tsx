'use client';

import React from 'react';
import Link from 'next/link';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import { Reveal } from './MotionPrimitives';

// Configurable placeholder URL for BUILD BY SHRI (replace with live portfolio URL when ready)
const DEVELOPER_BRAND_URL = '';

export function Footer() {
  const { settings, pushToast } = useDemoStore();

  const handleDeveloperClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!DEVELOPER_BRAND_URL) {
      e.preventDefault();
      pushToast('BUILD BY SHRI link placeholder — set DEVELOPER_BRAND_URL in Footer.tsx to connect.', 'neutral');
    }
  };

  return (
    <footer className="bg-[#191919] text-[#F8F6F1] border-t border-[#2A2A2A] no-print">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20" y={16}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="font-editorial text-3xl tracking-[0.2em] text-[#F8F6F1] block">
              {settings.brandName}
            </Link>
            <p className="font-editorial italic text-lg text-[#B89A69]">{settings.tagline}</p>
            <p className="text-sm text-[#F8F6F1]/75 leading-relaxed max-w-sm">
              A fictional luxury wedding photography and cinematic filmmaking studio created as a high-converting website
              demonstration.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#F8F6F1]/60">
              <span>{settings.city} · Fictional Demo Studio</span>
            </div>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-medium tracking-[0.14em] text-[#B89A69]">Studio</h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6F1]/80">
              <li><Link href="/" className="hover:text-[#B89A69] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#B89A69] transition-colors">About Us</Link></li>
              <li><Link href="/portfolio" className="hover:text-[#B89A69] transition-colors">Portfolio</Link></li>
              <li><Link href="/services" className="hover:text-[#B89A69] transition-colors">Services</Link></li>
              <li><Link href="/packages" className="hover:text-[#B89A69] transition-colors">Packages</Link></li>
            </ul>
          </div>

          {/* Client Tools */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-medium tracking-[0.14em] text-[#B89A69]">Client Concierge</h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6F1]/80">
              <li><Link href="/availability" className="hover:text-[#B89A69] transition-colors">Date Availability</Link></li>
              <li><Link href="/estimator" className="hover:text-[#B89A69] transition-colors">Instant Price Estimator</Link></li>
              <li><Link href="/booking" className="hover:text-[#B89A69] transition-colors">Multi-Step Booking</Link></li>
              <li><Link href="/album-tracking" className="hover:text-[#B89A69] transition-colors">Album Delivery Tracking</Link></li>
              <li><Link href="/admin" className="hover:text-[#B89A69] transition-colors">Demo Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* Fictional Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-medium tracking-[0.14em] text-[#B89A69]">Demo Contact</h3>
            <div className="space-y-2 text-sm text-[#F8F6F1]/80 leading-relaxed">
              <p>{settings.addressPlaceholder}</p>
              <p className="tabular-nums">{settings.phonePlaceholder}</p>
              <p>{settings.emailPlaceholder}</p>
              <p className="text-xs text-[#F8F6F1]/60 pt-1">{settings.businessHours}</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex mt-2 items-center text-xs font-medium tracking-[0.08em] text-[#B89A69] hover:text-[#F8F6F1] underline underline-offset-4 transition-colors"
            >
              Open Contact Page
            </Link>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#2A2A2A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F8F6F1]/60">
          <p>© {new Date().getFullYear()} {settings.brandName}. ALL RIGHTS RESERVED.</p>
          <p>Sample content, pricing, reviews &amp; bookings are illustrative only. Stored locally in your browser.</p>
        </div>

        {/* Premium Developer Branding */}
        <div className="mt-8 pt-7 border-t border-[#2A2A2A]/70 text-center">
          <p className="text-[11px] tracking-[0.16em] text-[#F8F6F1]/55">
            Designed &amp; Developed by
          </p>
          <a
            href={DEVELOPER_BRAND_URL || '#developer-credit'}
            target={DEVELOPER_BRAND_URL ? '_blank' : undefined}
            rel={DEVELOPER_BRAND_URL ? 'noopener noreferrer' : undefined}
            onClick={handleDeveloperClick}
            className="group inline-block mt-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A69] rounded-sm px-2 py-0.5"
          >
            <span className="font-editorial text-xl sm:text-2xl font-medium tracking-[0.22em] text-[#B89A69] group-hover:text-[#F8F6F1] transition-colors duration-300 block">
              BUILD BY SHRI
            </span>
            <span
              className="block mx-auto mt-1 h-px w-0 bg-[#B89A69] group-hover:w-full transition-all duration-300"
              aria-hidden="true"
            />
          </a>
          <p className="text-[11px] tracking-[0.18em] text-[#F8F6F1]/60 mt-1">
            Creative Digital Experiences
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
