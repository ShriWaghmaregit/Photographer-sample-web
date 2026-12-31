'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ScrollTextHighlight } from './ScrollTextHighlight';

gsap.registerPlugin(ScrollTrigger);

interface PinZoomShowcaseProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function PinZoomShowcase({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  objectPosition = 'center center',
  ctaLabel = 'Explore Full Archive',
  ctaHref = '/portfolio',
}: PinZoomShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const clipFrameRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const clipFrame = clipFrameRef.current;
    const imageEl = imageRef.current;
    const progressEl = progressRef.current;
    const copyEl = copyRef.current;
    if (!section || !imageEl || !clipFrame) return;

    const mm = gsap.matchMedia();

    // Desktop & Tablet: Cinematic Inset-Card-to-Full-Viewport Scroll Expand + Pin & Zoom
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=105%',
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        clipFrame,
        { clipPath: 'inset(7% 8% 7% 8% round 10px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power1.inOut' },
        0
      );

      tl.fromTo(
        imageEl,
        { scale: 1.08, yPercent: 0 },
        { scale: 1.0, yPercent: -1.5, ease: 'none' },
        0
      );

      if (progressEl) {
        tl.fromTo(
          progressEl,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none' },
          0
        );
      }

      if (copyEl) {
        tl.fromTo(
          copyEl,
          { y: 20, opacity: 0.85 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        );
      }
    });

    // Mobile: gentle inset-to-full clip expansion without jarring pinning
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        clipFrame,
        { clipPath: 'inset(3% 4% 3% 4% round 6px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            end: 'center center',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        imageEl,
        { scale: 1.08 },
        {
          scale: 1.0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-[3] w-full bg-[#141413] text-[#F8F6F1] overflow-x-clip shadow-[0_-18px_48px_rgba(0,0,0,0.2)]"
    >
      <div
        ref={clipFrameRef}
        className="relative w-full min-h-[72vh] md:h-[92vh] md:min-h-[600px] md:max-h-[960px] flex items-end overflow-hidden will-change-[clip-path]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imageRef}
          src={image}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          loading="eager"
          style={{ objectPosition }}
          className="absolute inset-0 h-full w-full object-cover will-change-transform origin-center"
        />

        {/* Editorial gradient scrim preserving photograph brilliance */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141413]/92 via-[#141413]/28 to-[#141413]/18"
        />

        {/* Subtle top champagne scroll hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[2px] bg-white/10"
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-[#B89A69] scale-x-0 will-change-transform"
          />
        </div>

        {/* Overlay Narrative */}
        <div
          ref={copyRef}
          className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20 pt-24 will-change-transform"
        >
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.2em] text-[#B89A69] font-medium mb-3">
              {eyebrow}
            </p>
            <ScrollTextHighlight
              text={title}
              as="h2"
              className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#F8F6F1] leading-[1.08] mb-4"
              baseOpacity={0.35}
              start="top 92%"
              end="bottom 62%"
            />
            <p className="text-sm sm:text-base text-[#F8F6F1]/82 leading-relaxed max-w-xl mb-7">
              {subtitle}
            </p>
            {ctaHref && (
              <Link
                href={ctaHref}
                className="lux-btn group inline-flex items-center gap-2 rounded-full border border-[#B89A69]/70 bg-[#191919]/55 backdrop-blur-sm px-6 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] whitespace-nowrap"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
