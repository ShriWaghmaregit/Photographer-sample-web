'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Film, Camera } from 'lucide-react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import { PORTFOLIO_CATEGORIES } from '@/lib/data/portfolio';
import type { PortfolioCategory, PortfolioItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { EditorialImage } from './EditorialImage';
import { EditorialHeading, EditorialText, HairlineRule } from './MotionPrimitives';
import { PinZoomShowcase } from './PinZoomShowcase';

export function PortfolioGallery() {
  const { portfolio } = useDemoStore();
  const [selectedCategory, setSelectedCategory] = useState<'All' | PortfolioCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? portfolio
      : portfolio.filter((item) => item.category === selectedCategory);

  const activeItem: PortfolioItem | null =
    activeIndex !== null && filtered[activeIndex] ? filtered[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length));
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.dataset.modalLock = 'true';
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      delete document.body.dataset.modalLock;
      if (document.body.dataset.introLock !== 'true') {
        document.body.style.overflow = '';
      }
    };
  }, [activeIndex, filtered.length]);

  const getAspectClass = (aspect: PortfolioItem['aspect']) => {
    if (aspect === 'portrait') return 'aspect-[3/4]';
    if (aspect === 'square') return 'aspect-square';
    return 'aspect-[4/3]';
  };

  return (
    <div className="bg-[#F8F6F1]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-10 border-b border-[#EAE4DA]">
        <HairlineRule className="w-12 mb-4" />
        <EditorialText className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3" delay={0.04}>
          Portfolio · {portfolio.length} Curated Entries
        </EditorialText>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <EditorialHeading as="h1" className="font-editorial text-4xl sm:text-6xl font-medium text-[#191919] leading-[1.08] mb-3">
              Wedding Stories Archive
            </EditorialHeading>
            <EditorialText className="text-sm sm:text-base text-[#5F5A53] max-w-2xl" delay={0.1}>
              Browse sample ceremonies, candid portraiture, and cinematic film frames. Select any photograph to inspect
              it in fullscreen with lighting and lens details.
            </EditorialText>
          </div>
          <p className="text-xs text-[#5F5A53] tabular-nums">
            Showing {filtered.length} of {portfolio.length} sample works
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Portfolio categories">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={cn(
                  'relative px-4 py-2 text-xs font-medium rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer overflow-hidden',
                  active
                    ? 'text-[#F8F6F1] border-[#191919]'
                    : 'bg-white text-[#5F5A53] border-[#EAE4DA] hover:border-[#191919] hover:text-[#191919]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#191919]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Masonry-Style Gallery */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {filtered.length === 0 ? (
          <div className="text-center py-20 rounded-sm border border-[#EAE4DA] bg-white">
            <Camera className="h-8 w-8 text-[#B89A69] mx-auto mb-3" strokeWidth={1.5} />
            <p className="font-editorial text-2xl text-[#191919]">No entries in this category yet</p>
            <p className="text-sm text-[#5F5A53] mt-1">Switch filters or add sample entries from the Admin Dashboard.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 8 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="group cursor-pointer"
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className={cn('relative overflow-hidden rounded-sm mb-3', getAspectClass(item.aspect))}>
                    <EditorialImage
                      src={item.image}
                      alt={item.imageAlt}
                      objectPosition={item.objectPosition}
                      tone={item.tone}
                      fallbackTitle={item.title}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-[1.05]"
                    />
                    {/* Subtle hover scrim */}
                    <div className="absolute inset-0 bg-[#191919]/0 group-hover:bg-[#191919]/35 transition-colors duration-300 flex items-end p-5">
                      <div className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 text-[#F8F6F1]">
                        <p className="text-xs tracking-[0.1em] text-[#B89A69] flex items-center gap-1.5">
                          {item.category === 'Cinematic Films' && <Film className="h-3.5 w-3.5" />}
                          <span>
                            {item.category === 'Cinematic Films' && item.filmDuration
                              ? `Film Still · ${item.filmDuration}`
                              : 'View Fullscreen'}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-0.5">
                    <p className="text-xs text-[#5F5A53]">
                      {item.category} · {item.date}
                    </p>
                    <h2 className="font-editorial text-2xl font-medium text-[#191919] group-hover:text-[#9B7D4E] transition-colors mt-0.5">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#5F5A53] mt-0.5">
                      {item.couple} · {item.location}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* Selective Pin & Zoom-In Featured Story Plate (2 of 2 total across site) */}
      <PinZoomShowcase
        eyebrow="Featured Wedding Story · Golden Sandstone Vows"
        title="Ananya & Vivaan — Udaipur Heritage Palace."
        subtitle="An afternoon courtyard walk framed by carved sandstone arches as winter sunlight settled across the pavilion."
        image="/images/hero_wedding_couple.jpg"
        imageAlt="Bride and groom walking hand in hand across a sunlit sandstone palace courtyard"
        objectPosition="center center"
        ctaLabel="Plan Your Story"
        ctaHref="/booking"
      />

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveIndex(null);
            }}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null || filtered.length <= 1) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const dx = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(dx) > 48) {
                setActiveIndex((prev) => {
                  if (prev === null) return null;
                  return dx < 0
                    ? (prev + 1) % filtered.length
                    : (prev - 1 + filtered.length) % filtered.length;
                });
              }
            }}
            className="fixed inset-0 z-50 bg-[#121212]/94 backdrop-blur-sm flex flex-col lg:flex-row items-center justify-center p-4 sm:p-8 gap-6 lg:gap-10 cursor-zoom-out"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="fixed top-5 right-5 z-50 h-11 w-11 rounded-full border border-white/25 bg-[#191919]/80 text-[#F8F6F1] flex items-center justify-center hover:border-[#B89A69] hover:text-[#B89A69] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous / Next Controls */}
            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)}
                  aria-label="Previous image"
                  className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 h-11 w-11 rounded-full border border-white/25 bg-[#191919]/80 text-[#F8F6F1] flex items-center justify-center hover:border-[#B89A69] hover:text-[#B89A69] transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                  aria-label="Next image"
                  className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 h-11 w-11 rounded-full border border-white/25 bg-[#191919]/80 text-[#F8F6F1] flex items-center justify-center hover:border-[#B89A69] hover:text-[#B89A69] transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[62vh] lg:max-h-[82vh] flex items-center justify-center cursor-default"
            >
              <EditorialImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                objectPosition={activeItem.objectPosition}
                tone={activeItem.tone}
                fallbackTitle={activeItem.title}
                reveal={false}
                className="w-full h-full max-h-[62vh] lg:max-h-[82vh] rounded-sm"
                imgClassName="object-contain bg-black"
              />
            </motion.div>

            <motion.div
              key={`meta-${activeItem.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm text-[#F8F6F1] space-y-4 cursor-default"
            >
              <p className="text-xs tracking-[0.12em] text-[#B89A69] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')} ·{' '}
                {activeItem.category}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium leading-tight">
                {activeItem.title}
              </h2>
              <p className="text-sm text-[#F8F6F1]/80 leading-relaxed">{activeItem.description}</p>

              <div className="pt-4 border-t border-white/15 space-y-1.5 text-xs text-[#F8F6F1]/70">
                <p>Couple: <span className="text-[#F8F6F1]">{activeItem.couple}</span></p>
                <p>Location: <span className="text-[#F8F6F1]">{activeItem.location}</span></p>
                <p>Date: <span className="text-[#F8F6F1]">{activeItem.date}</span></p>
                <p className="tabular-nums">Camera Spec: <span className="text-[#F8F6F1]">{activeItem.cameraSpec}</span></p>
                {activeItem.filmDuration && (
                  <p className="tabular-nums">Film Duration: <span className="text-[#B89A69]">{activeItem.filmDuration} (Sample Still)</span></p>
                )}
              </div>
              <p className="text-[11px] text-[#F8F6F1]/45 pt-2">
                Click outside, press ESC, or use arrow keys to navigate. Demonstration gallery entry.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
