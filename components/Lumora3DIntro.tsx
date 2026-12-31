'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function Lumora3DIntro() {
  const [phase, setPhase] = useState<'active' | 'curtain' | 'done'>('active');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

    let active = true;
    if (prefersReduced) {
      queueMicrotask(() => {
        if (active) setReducedMotion(true);
      });
    }

    document.body.dataset.introLock = 'true';
    document.body.style.overflow = 'hidden';

    // Open luxury silk curtain / camera shutter wipe smoothly
    const revealAtMs = prefersReduced ? 1100 : 2850;
    const finishAtMs = prefersReduced ? 1600 : 3950;

    const curtainTimer = window.setTimeout(() => {
      if (!active) return;
      delete document.body.dataset.introLock;
      document.body.style.overflow = '';
      setPhase('curtain');
    }, revealAtMs);

    const doneTimer = window.setTimeout(() => {
      if (!active) return;
      delete document.body.dataset.introLock;
      document.body.style.overflow = '';
      setPhase('done');
    }, finishAtMs);

    return () => {
      active = false;
      window.clearTimeout(curtainTimer);
      window.clearTimeout(doneTimer);
      delete document.body.dataset.introLock;
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="lumora-curtain-preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: 'none' }}
          transition={{ duration: 0.2 }}
          className={[
            'fixed inset-0 z-[150] flex items-center justify-center overflow-hidden select-none no-print',
            phase === 'curtain' ? 'pointer-events-none' : '',
          ].join(' ')}
          aria-label="LUMORA — Where Moments Become Forever"
        >
          {/* Upper Silk Shutter Curtain Panel */}
          <motion.div
            aria-hidden="true"
            initial={{ y: '0%' }}
            animate={{ y: phase === 'curtain' ? '-100%' : '0%' }}
            transition={{
              duration: reducedMotion ? 0.45 : 0.95,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#0b0a09] border-b border-[#B89A69]/35 will-change-transform"
          />

          {/* Lower Silk Shutter Curtain Panel */}
          <motion.div
            aria-hidden="true"
            initial={{ y: '0%' }}
            animate={{ y: phase === 'curtain' ? '100%' : '0%' }}
            transition={{
              duration: reducedMotion ? 0.45 : 0.95,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0b0a09] border-t border-[#B89A69]/35 will-change-transform"
          />

          {/* Subtle champagne-gold seam flash right as shutter opens */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              phase === 'curtain'
                ? { scaleX: 1, opacity: [0.9, 0] }
                : { scaleX: 0.35, opacity: 0.35 }
            }
            transition={{ duration: phase === 'curtain' ? 0.65 : 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#E5C585] to-transparent z-20"
          />

          {/* Ambient warm studio key light */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: phase === 'curtain' ? 0 : 0.78,
              scale: phase === 'curtain' ? 1.15 : 1,
            }}
            transition={{ duration: reducedMotion ? 0.4 : 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                'radial-gradient(ellipse 58% 46% at 50% 50%, rgba(196, 162, 101, 0.2) 0%, rgba(120, 92, 50, 0.06) 42%, rgba(11, 10, 9, 0) 74%)',
            }}
          />

          {/* Centered Brand Mark + Subtle Moving 3D Camera Backdrop */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{
              opacity: phase === 'curtain' ? 0 : 1,
              scale: phase === 'curtain' ? 0.96 : 1,
            }}
            transition={{ duration: reducedMotion ? 0.3 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lumora-3d-stage relative z-10 flex flex-col items-center justify-center px-6 text-center"
          >
            {/* Moving 3D Champagne-Gold Photographer Camera positioned behind LUMORA */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center -translate-y-[8%] lumora-3d-preserve"
            >
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.84, rotateY: -14, rotateX: 8, y: 18, z: -130 }
                }
                animate={
                  reducedMotion
                    ? { opacity: 0.36 }
                    : {
                        opacity: [0, 0.48, 0.42],
                        scale: [0.84, 1.0, 1.06],
                        rotateY: [-14, 5, -2],
                        rotateX: [8, -2, 0],
                        y: [18, -4, 0],
                        z: [-130, -85, -65],
                      }
                }
                transition={{ duration: reducedMotion ? 0.7 : 2.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative shrink-0 w-[86vw] max-w-[740px] aspect-video"
              >
                <div
                  className="relative h-full w-full"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 68% 72% at 50% 50%, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 92%)',
                    maskImage:
                      'radial-gradient(ellipse 68% 72% at 50% 50%, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 92%)',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/lumora-3d-camera.jpg"
                    alt=""
                    referrerPolicy="no-referrer"
                    decoding="sync"
                    fetchPriority="high"
                    className="h-full w-full object-contain brightness-90 contrast-105"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[6%] top-[34%] h-[34%] rounded-full blur-2xl"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(11, 10, 9, 0.65) 0%, rgba(11, 10, 9, 0.3) 54%, rgba(11, 10, 9, 0) 82%)',
                  }}
                />
              </motion.div>
            </div>

            {/* Single Clean Metallic Champagne-Gold LUMORA Wordmark (No Duplicate Stacked Text) */}
            <div className="relative z-10 overflow-hidden py-1">
              <motion.p
                initial={{ y: reducedMotion ? '0%' : '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: reducedMotion ? 0.5 : 0.95, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="lumora-gold-single font-editorial text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-semibold tracking-[0.26em] sm:tracking-[0.32em] pl-[0.26em] sm:pl-[0.32em] leading-none"
              >
                LUMORA
              </motion.p>
            </div>

            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 0.85 }}
              transition={{ duration: reducedMotion ? 0.4 : 0.8, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 my-4 block h-px w-24 sm:w-32 bg-[#B89A69]"
            />

            <motion.p
              initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.4 : 0.75, delay: 0.92, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 font-sans text-[11px] sm:text-xs md:text-[13px] font-medium tracking-[0.32em] sm:tracking-[0.4em] pl-[0.32em] sm:pl-[0.4em] text-[#E6D3B0]/92"
            >
              WHERE MOMENTS BECOME FOREVER
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
