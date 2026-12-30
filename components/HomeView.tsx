'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import { SERVICES } from '@/lib/data/services';
import { WHY_CHOOSE_US } from '@/lib/data/demoData';
import { EditorialImage } from './EditorialImage';
import { EditorialMarquee, LargeEditorialMarquee, Reveal } from './MotionPrimitives';
import { ScrollTextHighlight } from './ScrollTextHighlight';
import { CurvedPhotoCarousel } from './CurvedPhotoCarousel';
import { PinZoomShowcase } from './PinZoomShowcase';
import { ServiceCard } from './ServiceCard';
import { PackageCard } from './PackageCard';
import { TestimonialCard } from './TestimonialCard';

export function HomeView() {
  const { portfolio, packages, testimonials } = useDemoStore();
  const featuredPortfolio = portfolio.filter((p) => p.featured).slice(0, 6);
  const previewServices = [
    SERVICES.find((s) => s.slug === 'wedding-photography')!,
    SERVICES.find((s) => s.slug === 'pre-wedding-photography')!,
    SERVICES.find((s) => s.slug === 'cinematic-wedding-films')!,
    SERVICES.find((s) => s.slug === 'candid-photography')!,
  ];

  return (
    <div className="bg-[#F8F6F1]">
      {/* HERO SECTION — Full-width cinematic wedding photograph */}
      <section className="relative w-full min-h-[82vh] sm:min-h-[86vh] flex items-end overflow-hidden bg-[#191919]">
        {/* Background Media */}
        <motion.div
          initial={{ scale: 1.04, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <EditorialImage
            src="/images/hero_wedding_couple.jpg"
            alt="Indian wedding couple walking hand in hand across a sunlit sandstone palace courtyard"
            priority
            className="h-full w-full"
            imgClassName="object-center"
            fallbackTitle="LUMORA — Wedding Stories"
          />
        </motion.div>

        {/* Measured Contrast Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#191919]/90 via-[#191919]/40 to-[#191919]/20"
          aria-hidden="true"
        />

        {/* Hero Copy */}
        <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-[13px] tracking-[0.2em] text-[#B89A69] font-medium mb-4">
              Every Frame Holds Forever · Mumbai &amp; Destination
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-medium text-[#F8F6F1] leading-[1.05] tracking-[-0.01em] mb-5">
              Your Love. Our Lens. Forever.
            </h1>
            <p className="text-sm sm:text-lg text-[#F8F6F1]/85 leading-relaxed max-w-xl mb-8">
              We capture the emotions, traditions and unforgettable moments that make your wedding uniquely yours.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="/portfolio"
                className="lux-btn group inline-flex items-center gap-2 rounded-full bg-[#B89A69] px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#191919] hover:bg-[#F8F6F1] whitespace-nowrap"
              >
                <span>Explore Our Stories</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/availability"
                className="lux-btn inline-flex items-center gap-2 rounded-full border border-[#F8F6F1]/60 bg-[#191919]/30 backdrop-blur-sm px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#F8F6F1] hover:text-[#191919] whitespace-nowrap"
              >
                <span>Check Your Date</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Editorial Marquee Divider */}
      <EditorialMarquee
        items={[
          'Wedding Photography',
          'Cinematic Films',
          'Pre-Wedding Stories',
          'Heirloom Linen Albums',
          'Mumbai & Destination',
          'Demo Studio Showcase',
        ]}
      />

      {/* A. INTRODUCTION SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3">
              01 · The Studio Philosophy
            </p>
            <ScrollTextHighlight
              text="We Don't Just Capture Moments. We Preserve Emotions."
              as="h2"
              className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919] leading-[1.12] mb-6"
              baseOpacity={0.24}
            />
            <p className="text-[15px] text-[#5F5A53] leading-relaxed mb-5 max-w-xl">
              LUMORA is a fictional luxury wedding photography and cinematic filmmaking collective based in Mumbai, Maharashtra, India.
              Founded by Aarav Mehta, our 12-member creative team blends quiet documentary observation with timeless
              editorial portraiture.
            </p>
            <p className="text-[15px] text-[#5F5A53] leading-relaxed mb-8 max-w-xl">
              From the shimmer of morning Haldi petals to candlelit heritage receptions, we photograph celebrations
              designed to feel effortless decades from now.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#191919] border-b border-[#191919] pb-1 hover:text-[#9B7D4E] hover:border-[#9B7D4E] transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/estimator"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#5F5A53] border-b border-transparent pb-1 hover:text-[#191919] hover:border-[#B89A69] transition-colors"
              >
                <span>Estimate Your Wedding</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-7 aspect-[3/4] overflow-hidden rounded-sm">
              <EditorialImage
                src="/images/portrait_royal_bride.jpg"
                alt="Fine-art bridal portrait bathed in soft heritage window light"
                objectPosition="center top"
                className="h-full w-full"
                fallbackTitle="Bridal Editorial"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="flex-1 aspect-[4/3] overflow-hidden rounded-sm">
                <EditorialImage
                  src="/images/ceremony_mehendi.jpg"
                  alt="Detailed close-up of bridal mehendi and antique gold bangles"
                  className="h-full w-full"
                  fallbackTitle="Mehendi Study"
                />
              </div>
              <div className="rounded-sm bg-[#EAE4DA] p-5 flex flex-col justify-between">
                <p className="font-editorial text-3xl text-[#191919] tabular-nums">8+ Years</p>
                <p className="text-xs text-[#5F5A53] mt-1 leading-snug">
                  12 creative specialists · Illustrative demo profile
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Full-width Studio Strip (4-column KPI strip below split) */}
        <div className="mt-16 pt-10 border-t border-[#EAE4DA] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: '240+', label: 'Sample Stories Archived', note: 'Illustrative demo figure' },
            { value: '12', label: 'Creative Team Members', note: 'Photo, film & album craft' },
            { value: '8–10 Wks', label: 'Heirloom Album Delivery', note: 'Tracked online end-to-end' },
            { value: '30%', label: 'Illustrative Booking Retainer', note: 'Demo payment schedule' },
          ].map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.05} y={14}>
              <p className="font-editorial text-3xl sm:text-4xl font-medium text-[#191919] tabular-nums">
                {stat.value}
              </p>
              <p className="text-sm font-medium text-[#191919] mt-1">{stat.label}</p>
              <p className="text-xs text-[#5F5A53] mt-0.5">{stat.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Large Editorial Horizontal Marquee + Sticky Section Overlap */}
      <LargeEditorialMarquee
        tone="light"
        items={[
          'LUMORA — WEDDING STORIES',
          'TIMELESS LOVE STORIES',
          'CAPTURING MOMENTS FOREVER',
        ]}
      />

      {/* B. FEATURED PORTFOLIO — 3D Curved Cylindrical Showcase (uses existing featured portfolio images) */}
      <CurvedPhotoCarousel items={featuredPortfolio} totalCount={portfolio.length} />

      {/* Selective Pin & Zoom-In Cinematic Showcase (1 of 2 total across site) */}
      <PinZoomShowcase
        eyebrow="Featured Wedding Story · Cinematic Scroll"
        title="Under a Thousand Lights, Every Frame Holds Forever."
        subtitle="From quiet sandstone courtyards to candlelit heritage receptions, every celebration is framed with unhurried editorial depth."
        image="/images/ceremony_reception.jpg"
        imageAlt="Bride and groom sharing their first dance beneath chandeliers and string lights at night"
        objectPosition="center center"
        ctaLabel="Explore All Stories"
        ctaHref="/portfolio"
      />

      {/* C. SERVICES PREVIEW */}
      <section className="relative z-[4] bg-[#F8F6F1] mx-auto max-w-full shadow-[0_-14px_38px_rgba(25,25,25,0.08)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-2">
              03 · Our Craft
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Photography &amp; Film Services
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#191919] border-b border-[#191919] pb-1 hover:text-[#9B7D4E] hover:border-[#9B7D4E] transition-colors self-start sm:self-auto"
          >
            <span>Explore All 12 Services</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {previewServices.map((srv, idx) => (
            <Reveal key={srv.id} delay={idx * 0.05} className="h-full">
              <ServiceCard service={srv} variant="preview" />
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {/* D. WHY CHOOSE US */}
      <section className="bg-[#EAE4DA]/55 border-y border-[#EAE4DA] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-2">
              04 · The LUMORA Standard
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Thoughtful Craft, End to End.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {WHY_CHOOSE_US.map((item, idx) => (
              <Reveal key={item.index} delay={(idx % 3) * 0.05} className="pt-6 border-t border-[#D6CEC0]">
                <p className="text-xs font-medium text-[#9B7D4E] tabular-nums mb-2">{item.index}.</p>
                <h3 className="font-editorial text-2xl font-medium text-[#191919] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5F5A53] leading-relaxed">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. FEATURED PACKAGES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-2">
              05 · Transparent Collections
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Featured Wedding Packages
            </h2>
            <p className="text-sm text-[#5F5A53] mt-2">
              All displayed prices are illustrative demo figures, not binding quotations.
            </p>
          </div>
          <Link
            href="/packages"
            className="lux-btn group inline-flex items-center gap-2 rounded-full border border-[#191919] px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#191919] hover:bg-[#191919] hover:text-[#F8F6F1] whitespace-nowrap self-start sm:self-auto"
          >
            <span>Compare All Packages</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 0.06} className="h-full">
              <PackageCard pkg={pkg} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* F. CUSTOMER TESTIMONIALS (Clearly marked fictional sample) */}
      <section className="bg-white border-y border-[#EAE4DA] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-2">
              06 · Fictional Demonstration Testimonials
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Sample Couple Notes
            </h2>
            <p className="text-sm text-[#5F5A53] mt-2">
              All testimonials below are fictional demonstration content and do not represent verified real reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.slice(0, 4).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} className="h-full">
                <TestimonialCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-booking Large Editorial Marquee */}
      <LargeEditorialMarquee
        tone="dark"
        items={[
          'TIMELESS LOVE STORIES',
          'CAPTURING MOMENTS FOREVER',
          'LUMORA — WEDDING STORIES',
        ]}
      />

      {/* G. QUICK CLIENT JOURNEY + FINAL CTA */}
      <section className="relative z-[4] bg-[#F8F6F1] shadow-[0_-16px_42px_rgba(0,0,0,0.16)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Link
            href="/availability"
            className="p-6 rounded-sm border border-[#EAE4DA] bg-white hover:border-[#B89A69] transition-colors group"
          >
            <p className="text-xs text-[#9B7D4E] font-medium mb-2">Step 01</p>
            <h3 className="font-editorial text-2xl text-[#191919] mb-1 group-hover:text-[#9B7D4E] transition-colors">
              Check Date Availability
            </h3>
            <p className="text-sm text-[#5F5A53]">
              Explore simulated open dates across February 2027 and reserve your spot.
            </p>
          </Link>
          <Link
            href="/estimator"
            className="p-6 rounded-sm border border-[#EAE4DA] bg-white hover:border-[#B89A69] transition-colors group"
          >
            <p className="text-xs text-[#9B7D4E] font-medium mb-2">Step 02</p>
            <h3 className="font-editorial text-2xl text-[#191919] mb-1 group-hover:text-[#9B7D4E] transition-colors">
              Calculate Instant Estimate
            </h3>
            <p className="text-sm text-[#5F5A53]">
              Customize events, coverage styles, days, and add-ons with instant PDF export.
            </p>
          </Link>
          <Link
            href="/album-tracking"
            className="p-6 rounded-sm border border-[#EAE4DA] bg-white hover:border-[#B89A69] transition-colors group"
          >
            <p className="text-xs text-[#9B7D4E] font-medium mb-2">Step 03</p>
            <h3 className="font-editorial text-2xl text-[#191919] mb-1 group-hover:text-[#9B7D4E] transition-colors">
              Track Album Delivery
            </h3>
            <p className="text-sm text-[#5F5A53]">
              Try sample ID <span className="font-medium text-[#191919] tabular-nums">LUM-2027-001</span> to preview
              live delivery stages.
            </p>
          </Link>
        </div>

        {/* Final Dark Editorial CTA */}
        <Reveal y={20}>
          <div className="relative overflow-hidden rounded-sm bg-[#191919] text-[#F8F6F1] px-6 sm:px-12 py-16 sm:py-24 text-center">
            <div className="relative z-10 max-w-2xl mx-auto">
              <p className="text-xs tracking-[0.2em] text-[#B89A69] font-medium mb-4 inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Now Accepting 2027 Demo Inquiries</span>
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] mb-5">
                Let&apos;s Create Something Beautiful Together.
              </h2>
              <p className="text-sm sm:text-base text-[#F8F6F1]/75 leading-relaxed mb-9 max-w-xl mx-auto">
                Experience the full client booking flow — select your date, build an estimate, submit a demo request, and
                watch it appear inside the Demo Admin Dashboard.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/booking"
                  className="lux-btn group inline-flex items-center gap-2 rounded-full bg-[#B89A69] px-8 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#191919] hover:bg-[#F8F6F1] whitespace-nowrap"
                >
                  <span>Start Your Booking</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/admin"
                  className="lux-btn inline-flex items-center gap-2 rounded-full border border-[#F8F6F1]/30 px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#F8F6F1] hover:border-[#B89A69] hover:text-[#B89A69] whitespace-nowrap"
                >
                  <span>Preview Admin Dashboard</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
        </div>
      </section>
    </div>
  );
}
