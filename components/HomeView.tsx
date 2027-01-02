'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, ChevronDown, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import { SERVICES } from '@/lib/data/services';
import { WHY_CHOOSE_US } from '@/lib/data/demoData';
import { EditorialImage } from './EditorialImage';
import {
  AnimatedCounter,
  EditorialHeading,
  EditorialMarquee,
  EditorialText,
  HairlineRule,
  LargeEditorialMarquee,
  MagneticLink,
  Reveal,
} from './MotionPrimitives';
import { ScrollTextHighlight } from './ScrollTextHighlight';
import { CurvedPhotoCarousel } from './CurvedPhotoCarousel';
import { PinZoomShowcase } from './PinZoomShowcase';
import { ServiceCard } from './ServiceCard';
import { PackageCard } from './PackageCard';
import { TestimonialCard } from './TestimonialCard';

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    src: '/images/hero_wedding_couple.jpg',
    alt: 'Indian wedding couple walking hand in hand across a sunlit sandstone palace courtyard',
    objectPosition: 'center center',
  },
  {
    src: '/images/ceremony_reception.jpg',
    alt: 'Bride and groom sharing their first dance beneath chandeliers and string lights at night',
    objectPosition: 'center center',
  },
  {
    src: '/images/ceremony_haldi.jpg',
    alt: 'Couple laughing together during a joyful Haldi ceremony with floating marigold petals',
    objectPosition: 'center 20%',
  },
  {
    src: '/images/ceremony_mehendi.jpg',
    alt: 'Detailed close-up of bridal mehendi and antique gold bangles',
    objectPosition: 'center center',
  },
  {
    src: '/images/portrait_royal_bride.jpg',
    alt: 'Fine-art bridal portrait bathed in soft heritage window light',
    objectPosition: 'center 18%',
  },
  {
    src: '/images/ceremony_groom_pheras.jpg',
    alt: 'Indian groom in an ivory embroidered sherwani walking through candlelit heritage palace arches toward the mandap',
    objectPosition: 'center 18%',
  },
];

export function HomeView() {
  const { portfolio, packages, testimonials } = useDemoStore();
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const philosophyParallaxRef = useRef<HTMLDivElement | null>(null);
  const brideParallaxRef = useRef<HTMLDivElement | null>(null);
  const mehendiParallaxRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroImageScale = useTransform(heroScroll, [0, 1], [1, 1.08]);
  const heroCopyY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const heroCopyOpacity = useTransform(heroScroll, [0, 0.78], [1, 0]);
  const scrollCueOpacity = useTransform(heroScroll, [0, 0.18], [1, 0]);

  useEffect(() => {
    const container = philosophyParallaxRef.current;
    const brideEl = brideParallaxRef.current;
    const mehendiEl = mehendiParallaxRef.current;
    if (!container || !brideEl || !mehendiEl) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        brideEl,
        { yPercent: -5 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );

      gsap.fromTo(
        mehendiEl,
        { yPercent: 6 },
        {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  // Automatically switch hero background photograph every 2 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, []);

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
      <section
        ref={heroRef}
        className="relative w-full min-h-[82vh] sm:min-h-[86vh] flex items-end overflow-hidden bg-[#191919]"
      >
        {/* Background Media with continuous Ken Burns breathing + scroll parallax */}
        <motion.div
          style={{ y: heroImageY, scale: heroImageScale }}
          className="absolute inset-0 will-change-transform"
        >
          <motion.div
            initial={{ scale: 1.06, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full w-full"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === heroSlideIndex;
              return (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  aria-hidden={!isActive}
                  style={{ objectPosition: slide.objectPosition }}
                  className={[
                    'absolute inset-0 h-full w-full object-cover animate-hero-kenburns transition-opacity duration-700 ease-out will-change-[opacity,transform]',
                    isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none',
                  ].join(' ')}
                />
              );
            })}
          </motion.div>
        </motion.div>

        {/* Measured Contrast Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#191919]/92 via-[#191919]/42 to-[#191919]/20"
          aria-hidden="true"
        />

        {/* Hero Copy with staggered editorial clip-rise */}
        <motion.div
          style={{ y: heroCopyY, opacity: heroCopyOpacity }}
          className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 pt-28 flex items-end justify-between gap-8 will-change-transform"
        >
          <div className="max-w-3xl">
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="block h-px w-14 origin-left bg-[#B89A69] mb-5"
            />
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-[13px] tracking-[0.2em] text-[#B89A69] font-medium mb-4"
            >
              Every Frame Holds Forever · Mumbai &amp; Destination
            </motion.p>
            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-medium text-[#F8F6F1] leading-[1.06] tracking-[-0.01em] mb-5">
              {['Your Love.', 'Our Lens.', 'Forever.'].map((phrase, idx) => (
                <span key={phrase} className="inline-block overflow-hidden mr-[0.22em] align-bottom">
                  <motion.span
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.22 + idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {phrase}
                  </motion.span>
                </span>
              ))}
            </h1>
            <p className="text-sm sm:text-lg text-[#F8F6F1]/85 leading-relaxed max-w-xl mb-8">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.78, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  We capture the emotions, traditions and unforgettable moments
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.78, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  that make your wedding uniquely yours.
                </motion.span>
              </span>
            </p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Link
                href="/portfolio"
                className="lux-btn group inline-flex items-center gap-2 rounded-full bg-[#B89A69] px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#191919] hover:bg-[#F8F6F1] whitespace-nowrap"
              >
                <span>Explore Our Stories</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <MagneticLink
                href="/availability"
                className="lux-btn inline-flex items-center gap-2 rounded-full border border-[#F8F6F1]/60 bg-[#191919]/30 backdrop-blur-sm px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#F8F6F1] hover:text-[#191919] whitespace-nowrap"
              >
                <span>Check Your Date</span>
              </MagneticLink>
            </motion.div>
          </div>

          {/* Refined Animated Scroll Cue */}
          <motion.div
            style={{ opacity: scrollCueOpacity }}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="hidden sm:flex flex-col items-center gap-2 text-[#F8F6F1]/70 pb-1 shrink-0"
          >
            <span className="text-[10px] tracking-[0.26em] uppercase [writing-mode:vertical-rl]">
              Scroll
            </span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 text-[#B89A69]" />
            </motion.span>
          </motion.div>
        </motion.div>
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
            <HairlineRule className="w-12 mb-4" />
            <EditorialText className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3" delay={0.04}>
              01 · The Studio Philosophy
            </EditorialText>
            <ScrollTextHighlight
              text="We Don't Just Capture Moments. We Preserve Emotions."
              as="h2"
              className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919] leading-[1.12] mb-6"
              baseOpacity={0.24}
            />
            <EditorialText className="text-[15px] text-[#5F5A53] leading-relaxed mb-5 max-w-xl" delay={0.08}>
              LUMORA is a fictional luxury wedding photography and cinematic filmmaking collective based in Mumbai, Maharashtra, India.
              Founded by Aarav Mehta, our 12-member creative team blends quiet documentary observation with timeless
              editorial portraiture.
            </EditorialText>
            <EditorialText className="text-[15px] text-[#5F5A53] leading-relaxed mb-8 max-w-xl" delay={0.14}>
              From the shimmer of morning Haldi petals to candlelit heritage receptions, we photograph celebrations
              designed to feel effortless decades from now.
            </EditorialText>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#191919] border-b border-[#191919] pb-1 hover:text-[#9B7D4E] hover:border-[#9B7D4E] transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <MagneticLink
                href="/estimator"
                strength={0.22}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#5F5A53] border-b border-transparent pb-1 hover:text-[#191919] hover:border-[#B89A69] transition-colors"
              >
                <span>Estimate Your Wedding</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticLink>
            </div>
          </Reveal>

          <div
            ref={philosophyParallaxRef}
            className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch"
          >
            <div
              ref={brideParallaxRef}
              className="col-span-7 aspect-[3/4] overflow-hidden rounded-sm will-change-transform"
            >
              <EditorialImage
                src="/images/portrait_royal_bride.jpg"
                alt="Fine-art bridal portrait bathed in soft heritage window light"
                objectPosition="center top"
                className="h-full w-full"
                fallbackTitle="Bridal Editorial"
              />
            </div>
            <div
              ref={mehendiParallaxRef}
              className="col-span-5 flex flex-col gap-4 will-change-transform"
            >
              <div className="flex-1 aspect-[4/3] overflow-hidden rounded-sm">
                <EditorialImage
                  src="/images/ceremony_mehendi.jpg"
                  alt="Detailed close-up of bridal mehendi and antique gold bangles"
                  className="h-full w-full"
                  fallbackTitle="Mehendi Study"
                />
              </div>
              <div className="rounded-sm bg-[#EAE4DA] p-5 flex flex-col justify-between">
                <p className="font-editorial text-3xl text-[#191919] tabular-nums">
                  <AnimatedCounter target={8} suffix="+ Years" />
                </p>
                <p className="text-xs text-[#5F5A53] mt-1 leading-snug">
                  12 creative specialists · Illustrative demo profile
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Studio Strip (4-column animated KPI strip below split) */}
        <div className="mt-16 pt-10 border-t border-[#EAE4DA] grid grid-cols-2 lg:grid-cols-4 gap-8">
          <Reveal delay={0} y={14}>
            <p className="font-editorial text-3xl sm:text-4xl font-medium text-[#191919] tabular-nums">
              <AnimatedCounter target={240} suffix="+" />
            </p>
            <p className="text-sm font-medium text-[#191919] mt-1">Sample Stories Archived</p>
            <p className="text-xs text-[#5F5A53] mt-0.5">Illustrative demo figure</p>
          </Reveal>
          <Reveal delay={0.06} y={14}>
            <p className="font-editorial text-3xl sm:text-4xl font-medium text-[#191919] tabular-nums">
              <AnimatedCounter target={12} />
            </p>
            <p className="text-sm font-medium text-[#191919] mt-1">Creative Team Members</p>
            <p className="text-xs text-[#5F5A53] mt-0.5">Photo, film &amp; album craft</p>
          </Reveal>
          <Reveal delay={0.12} y={14}>
            <p className="font-editorial text-3xl sm:text-4xl font-medium text-[#191919] tabular-nums">
              8–<AnimatedCounter target={10} suffix=" Wks" />
            </p>
            <p className="text-sm font-medium text-[#191919] mt-1">Heirloom Album Delivery</p>
            <p className="text-xs text-[#5F5A53] mt-0.5">Tracked online end-to-end</p>
          </Reveal>
          <Reveal delay={0.18} y={14}>
            <p className="font-editorial text-3xl sm:text-4xl font-medium text-[#191919] tabular-nums">
              <AnimatedCounter target={30} suffix="%" />
            </p>
            <p className="text-sm font-medium text-[#191919] mt-1">Illustrative Booking Retainer</p>
            <p className="text-xs text-[#5F5A53] mt-0.5">Demo payment schedule</p>
          </Reveal>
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
            <HairlineRule className="w-10 mb-3" />
            <EditorialText className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-2" delay={0.04}>
              03 · Our Craft
            </EditorialText>
            <EditorialHeading className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Photography &amp; Film Services
            </EditorialHeading>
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
            <Reveal key={srv.id} delay={idx * 0.06} className="h-full">
              <ServiceCard
                service={srv}
                variant="preview"
                displayIndex={String(idx + 1).padStart(2, '0')}
              />
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {/* D. WHY CHOOSE US */}
      <section className="bg-[#EAE4DA]/55 border-y border-[#EAE4DA] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <HairlineRule className="w-10 mb-3" />
            <EditorialText className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-2" delay={0.04}>
              04 · The LUMORA Standard
            </EditorialText>
            <EditorialHeading className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Thoughtful Craft, End to End.
            </EditorialHeading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {WHY_CHOOSE_US.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={(idx % 3) * 0.06}
                className="group pt-6 border-t border-[#D6CEC0] hover:border-[#B89A69] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
              >
                <p className="text-xs font-medium text-[#9B7D4E] tabular-nums mb-2">{item.index}.</p>
                <h3 className="font-editorial text-2xl font-medium text-[#191919] group-hover:text-[#9B7D4E] transition-colors mb-2">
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
            <HairlineRule className="w-10 mb-3" />
            <EditorialText className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-2" delay={0.04}>
              05 · Transparent Collections
            </EditorialText>
            <EditorialHeading className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Featured Wedding Packages
            </EditorialHeading>
            <EditorialText className="text-sm text-[#5F5A53] mt-2" delay={0.1}>
              All displayed prices are illustrative demo figures, not binding quotations.
            </EditorialText>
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
            <HairlineRule className="w-10 mb-3" />
            <EditorialText className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-2" delay={0.04}>
              06 · Fictional Demonstration Testimonials
            </EditorialText>
            <EditorialHeading className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Sample Couple Notes
            </EditorialHeading>
            <EditorialText className="text-sm text-[#5F5A53] mt-2" delay={0.1}>
              All testimonials below are fictional demonstration content and do not represent verified real reviews.
            </EditorialText>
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
          {[
            {
              href: '/availability',
              step: 'Step 01',
              title: 'Check Date Availability',
              desc: 'Explore simulated open dates across February 2027 and reserve your spot.',
            },
            {
              href: '/estimator',
              step: 'Step 02',
              title: 'Calculate Instant Estimate',
              desc: 'Customize events, coverage styles, days, and add-ons with instant PDF export.',
            },
            {
              href: '/album-tracking',
              step: 'Step 03',
              title: 'Track Album Delivery',
              desc: null,
            },
          ].map((card, idx) => (
            <Reveal key={card.step} delay={idx * 0.06} y={16}>
              <Link
                href={card.href}
                className="block h-full p-6 rounded-sm border border-[#EAE4DA] bg-white hover:border-[#B89A69] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(25,25,25,0.14)] transition-all duration-300 group"
              >
                <p className="text-xs text-[#9B7D4E] font-medium mb-2">{card.step}</p>
                <h3 className="font-editorial text-2xl text-[#191919] mb-1 group-hover:text-[#9B7D4E] transition-colors">
                  {card.title}
                </h3>
                {card.desc ? (
                  <p className="text-sm text-[#5F5A53]">{card.desc}</p>
                ) : (
                  <p className="text-sm text-[#5F5A53]">
                    Try sample ID <span className="font-medium text-[#191919] tabular-nums">LUM-2027-001</span> to preview
                    live delivery stages.
                  </p>
                )}
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Final Dark Editorial CTA */}
        <Reveal y={20}>
          <div className="relative overflow-hidden rounded-sm bg-[#191919] text-[#F8F6F1] px-6 sm:px-12 py-16 sm:py-24 text-center">
            <div className="relative z-10 max-w-2xl mx-auto">
              <EditorialText className="text-xs tracking-[0.2em] text-[#B89A69] font-medium mb-4 inline-flex items-center gap-2" delay={0.04}>
                <Sparkles className="h-3.5 w-3.5" />
                <span>Now Accepting 2027 Demo Inquiries</span>
              </EditorialText>
              <EditorialHeading className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] mb-5" delay={0.08}>
                Let&apos;s Create Something Beautiful Together.
              </EditorialHeading>
              <EditorialText className="text-sm sm:text-base text-[#F8F6F1]/75 leading-relaxed mb-9 max-w-xl mx-auto" delay={0.14}>
                Experience the full client booking flow — select your date, build an estimate, submit a demo request, and
                watch it appear inside the Demo Admin Dashboard.
              </EditorialText>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <MagneticLink
                  href="/booking"
                  className="lux-btn group inline-flex items-center gap-2 rounded-full bg-[#B89A69] px-8 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#191919] hover:bg-[#F8F6F1] whitespace-nowrap"
                >
                  <span>Start Your Booking</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </MagneticLink>
                <Link
                  href="/admin"
                  className="lux-btn inline-flex items-center gap-2 rounded-full border border-[#F8F6F1]/30 px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#F8F6F1] hover:border-[#B89A69] hover:text-[#B89A69] whitespace-nowrap"
                >
                  <span>Preview Admin Dashboard</span>
                </Link>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <MagneticLink
                  href="/availability"
                  className="lux-btn inline-flex items-center gap-2 rounded-full border border-[#F8F6F1]/45 bg-[#191919]/40 px-7 py-3 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#F8F6F1] hover:text-[#191919] whitespace-nowrap"
                >
                  <span>Check Your Date</span>
                </MagneticLink>
                <MagneticLink
                  href="/estimator"
                  className="lux-btn inline-flex items-center gap-2 rounded-full border border-[#B89A69]/60 bg-[#B89A69]/10 px-7 py-3 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#E6D3B0] hover:bg-[#B89A69] hover:text-[#191919] whitespace-nowrap"
                >
                  <span>Customize in Estimator</span>
                </MagneticLink>
              </div>
            </div>
          </div>
        </Reveal>
        </div>
      </section>
    </div>
  );
}
