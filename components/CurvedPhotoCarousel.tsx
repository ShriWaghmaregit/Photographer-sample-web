'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { PortfolioItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { EditorialImage } from './EditorialImage';

interface CurvedPhotoCarouselProps {
  items: PortfolioItem[];
  totalCount: number;
}

const AUTO_SCROLL_INTERVAL_MS = 1000;
const INTERACTION_RESUME_MS = 2000;

export function CurvedPhotoCarousel({ items, totalCount }: CurvedPhotoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveringActive, setHoveringActive] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isFinePointer, setIsFinePointer] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const draggedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothCursorX = useSpring(cursorX, { stiffness: 360, damping: 28, mass: 0.4 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 360, damping: 28, mass: 0.4 });

  const count = items.length;

  useEffect(() => {
    const fine =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: fine)').matches ?? false) &&
      !(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
    queueMicrotask(() => setIsFinePointer(fine));
  }, []);

  const scheduleResume = useCallback(() => {
    setIsPaused(true);
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
      resumeTimerRef.current = null;
    }, INTERACTION_RESUME_MS);
  }, []);

  const goPrev = useCallback(
    (manual = false) => {
      setActiveIndex((prev) => (prev - 1 + count) % count);
      if (manual) scheduleResume();
    },
    [count, scheduleResume]
  );

  const goNext = useCallback(
    (manual = false) => {
      setActiveIndex((prev) => (prev + 1) % count);
      if (manual) scheduleResume();
    },
    [count, scheduleResume]
  );

  const selectSlide = useCallback(
    (idx: number) => {
      setActiveIndex(idx);
      scheduleResume();
    },
    [scheduleResume]
  );

  // Automatic one-by-one side-by-side scrolling every 1 second
  useEffect(() => {
    if (count <= 1 || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_SCROLL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [count, isPaused]);

  // Clean up resume timeout on unmount
  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const handleActiveTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 8.5,
      ry: px * 10.5,
    });
  };

  const handleActiveTiltLeave = () => {
    setHoveringActive(false);
    setTilt({ rx: 0, ry: 0 });
  };

  // Mouse / pen drag handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    pointerStartX.current = e.clientX;
    draggedRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 36) {
      draggedRef.current = true;
      if (dx < 0) goNext(true);
      else goPrev(true);
    }
  };

  // Dedicated mobile touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
    draggedRef.current = false;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.changedTouches[0];
    if (touchStartX.current === null || touchStartY.current === null || !t) {
      scheduleResume();
      return;
    }
    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
      draggedRef.current = true;
      if (dx < 0) goNext(true);
      else goPrev(true);
    } else {
      scheduleResume();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext(true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev(true);
    }
  };

  // Compute shortest circular signed offset in [-count/2, count/2]
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  if (count === 0) return null;
  const activeItem = items[activeIndex];

  return (
    <section
      className="relative z-[2] bg-[#141413] text-[#F8F6F1] py-20 lg:py-28 overflow-x-clip shadow-[0_-18px_48px_rgba(0,0,0,0.18)]"
    >
      {/* Soft cinematic champagne lighting behind the active frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-[420px] w-[78vw] max-w-[920px] rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(184, 154, 105, 0.28) 0%, rgba(120, 92, 50, 0.08) 45%, rgba(20, 20, 19, 0) 76%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#B89A69] font-medium mb-2">
              02 · Featured Stories · Interactive 3D Showcase
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-[#F8F6F1]">
              Selected Wedding Portfolio
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="lux-btn group inline-flex items-center gap-2 rounded-full border border-[#F8F6F1]/35 px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:border-[#B89A69] hover:text-[#191919] whitespace-nowrap self-start sm:self-auto"
          >
            <span>View All {totalCount} Projects</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3D Cylindrical Carousel Stage with Floating "View Story" Magnetic Cursor */}
        <div
          ref={stageRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleActiveTiltLeave}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStartX.current = null;
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartX.current = null;
            touchStartY.current = null;
            scheduleResume();
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured wedding stories 3D carousel"
          className={cn(
            'relative mx-auto h-[320px] sm:h-[400px] lg:h-[450px] w-full max-w-6xl select-none touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A69] rounded-sm',
            hoveringActive && isFinePointer ? 'cursor-none' : 'cursor-grab active:cursor-grabbing'
          )}
          style={{ perspective: '1350px' }}
        >
          {/* Floating Circular Magnetic Pill Cursor ("View Story") */}
          {isFinePointer && (
            <AnimatePresence>
              {hoveringActive && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.35, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.35, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    x: smoothCursorX,
                    y: smoothCursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                  }}
                  className="pointer-events-none absolute top-0 left-0 z-40 h-20 w-20 rounded-full bg-[#B89A69]/95 text-[#191919] shadow-[0_14px_32px_rgba(0,0,0,0.45)] flex items-center justify-center text-[10px] font-semibold uppercase tracking-[0.14em] text-center leading-tight px-2"
                >
                  View Story
                </motion.div>
              )}
            </AnimatePresence>
          )}

          <div
            className="relative h-full w-full flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {items.map((item, idx) => {
              const offset = getOffset(idx);
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;
              const isActive = offset === 0;

              // Lightweight CSS 3D cylindrical curve math with seamless wrap-around + mouse-tilt on active card
              const clampedOffset = Math.max(-2.6, Math.min(2.6, offset));
              const rotateY = clampedOffset * -24 + (isActive ? tilt.ry : 0);
              const rotateX = isActive ? tilt.rx : 0;
              const translateX = clampedOffset * 62;
              const translateZ = -Math.min(absOffset, 3) * 130 + (isActive && hoveringActive ? 22 : 0);
              const scale = isActive ? (hoveringActive ? 1.02 : 1) : absOffset === 1 ? 0.85 : absOffset === 2 ? 0.7 : 0.58;
              const opacity = isActive ? 1 : absOffset === 1 ? 0.72 : absOffset === 2 ? 0.36 : 0;

              return (
                <div
                  key={item.id}
                  onMouseEnter={isActive ? () => setHoveringActive(true) : undefined}
                  onMouseMove={isActive ? handleActiveTiltMove : undefined}
                  onMouseLeave={isActive ? handleActiveTiltLeave : undefined}
                  onClick={() => {
                    if (draggedRef.current) return;
                    if (!isActive) selectSlide(idx);
                  }}
                  style={{
                    transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
                    opacity,
                    zIndex: 20 - absOffset,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  className={cn(
                    'absolute w-[74vw] sm:w-[48vw] md:w-[44vw] lg:w-[460px] aspect-[4/3] rounded-sm overflow-hidden will-change-transform border',
                    isActive && hoveringActive
                      ? 'transition-[opacity,box-shadow,border-color] duration-200 border-[#E5C585]/85 shadow-[0_32px_80px_rgba(0,0,0,0.72)]'
                      : 'transition-[transform,opacity,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                    isActive && !hoveringActive
                      ? 'border-[#B89A69]/65 shadow-[0_28px_72px_rgba(0,0,0,0.68)]'
                      : '',
                    !isActive
                      ? 'border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.5)] cursor-pointer'
                      : ''
                  )}
                >
                  {isActive ? (
                    <Link
                      href="/portfolio"
                      draggable={false}
                      onClick={(e) => {
                        if (draggedRef.current) e.preventDefault();
                      }}
                      className={cn(
                        'block h-full w-full group',
                        isFinePointer ? 'cursor-none' : 'cursor-pointer'
                      )}
                      aria-label={`Open ${item.title} in portfolio`}
                    >
                      <EditorialImage
                        src={item.image}
                        alt={item.imageAlt}
                        objectPosition={item.objectPosition}
                        tone={item.tone}
                        fallbackTitle={item.title}
                        reveal={false}
                        className="h-full w-full"
                        imgClassName="pointer-events-none select-none group-hover:scale-[1.05]"
                      />
                    </Link>
                  ) : (
                    <EditorialImage
                      src={item.image}
                      alt={item.imageAlt}
                      objectPosition={item.objectPosition}
                      tone={item.tone}
                      fallbackTitle={item.title}
                      reveal={false}
                      className="h-full w-full"
                      imgClassName="pointer-events-none select-none"
                    />
                  )}

                  {/* Subtle cinematic edge shading for non-active side frames */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute inset-0 transition-opacity duration-500',
                      isActive ? 'bg-gradient-to-t from-[#141413]/45 via-transparent to-transparent opacity-100' : 'bg-[#0b0b0a]/45 opacity-100'
                    )}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Story Metadata + Navigation Controls */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/12 pt-7">
          <div className="text-center md:text-left min-w-0">
            <p className="text-xs tracking-[0.14em] text-[#B89A69] tabular-nums mb-1">
              {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} · {activeItem.category}
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#F8F6F1]">
              {activeItem.title}
            </h3>
            <p className="text-sm text-[#F8F6F1]/70 mt-0.5">
              {activeItem.couple} · {activeItem.location}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => goPrev(true)}
              aria-label="Previous featured story"
              className="lux-btn h-11 w-11 rounded-full border border-white/25 bg-white/5 text-[#F8F6F1] flex items-center justify-center hover:border-[#B89A69] hover:text-[#B89A69] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Featured story slides">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show ${item.title}`}
                  onClick={() => selectSlide(idx)}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                    idx === activeIndex ? 'w-7 bg-[#B89A69]' : 'w-1.5 bg-white/30 hover:bg-white/55'
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goNext(true)}
              aria-label="Next featured story"
              className="lux-btn h-11 w-11 rounded-full border border-white/25 bg-white/5 text-[#F8F6F1] flex items-center justify-center hover:border-[#B89A69] hover:text-[#B89A69] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
