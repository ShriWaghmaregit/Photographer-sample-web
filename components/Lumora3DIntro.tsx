'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function Lumora3DIntro() {
  const [visible, setVisible] = useState(true);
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

    // Exact 5.0-second cinematic reveal (shorter serene fade if reduced motion is preferred)
    const durationMs = prefersReduced ? 1800 : 4450;
    const hideTimer = window.setTimeout(() => {
      if (!active) return;
      delete document.body.dataset.introLock;
      document.body.style.overflow = '';
      setVisible(false);
    }, durationMs);

    return () => {
      active = false;
      window.clearTimeout(hideTimer);
      delete document.body.dataset.introLock;
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="lumora-3d-intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: 'none' }}
          transition={{ duration: reducedMotion ? 0.45 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[150] flex items-center justify-center overflow-hidden bg-[#060605] select-none no-print"
          aria-label="LUMORA — Where Moments Become Forever."
        >
          {/* 0–1s: Subtle cinematic golden ambient key light emerging from darkness */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: [0, 0.9, 0.78], scale: [0.72, 1.05, 1.1] }}
            transition={{ duration: reducedMotion ? 0.8 : 4.2, times: [0, 0.32, 1], ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 62% 48% at 50% 48%, rgba(196, 162, 101, 0.22) 0%, rgba(120, 92, 50, 0.08) 38%, rgba(6, 6, 5, 0) 72%)',
            }}
          />

          {/* Soft vertical studio beam behind the metallic letters */}
          {!reducedMotion && (
            <motion.div
              initial={{ opacity: 0, scaleY: 0.5 }}
              animate={{ opacity: [0, 0.55, 0.35], scaleY: [0.5, 1, 1.05] }}
              transition={{ duration: 3.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 h-[78vh] w-[48vw] max-w-[680px] blur-3xl"
              style={{
                background:
                  'linear-gradient(180deg, rgba(226, 198, 142, 0.14) 0%, rgba(184, 154, 105, 0.06) 55%, transparent 100%)',
              }}
            />
          )}

          {/* 3D Perspective Stage */}
          <div className="lumora-3d-stage relative z-10 flex flex-col items-center justify-center px-6 text-center">
            {/* Moving 3D Champagne-Gold Photographer Camera positioned dead-center behind LUMORA */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center -translate-y-[8%] lumora-3d-preserve"
            >
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.78,
                        rotateY: -18,
                        rotateX: 11,
                        y: 26,
                        z: -150,
                      }
                }
                animate={
                  reducedMotion
                    ? { opacity: 0.42 }
                    : {
                        opacity: [0, 0.62, 0.54, 0.48],
                        scale: [0.78, 1.0, 1.07, 1.12],
                        rotateY: [-18, 6, -5, 2],
                        rotateX: [11, -3, 2, 0],
                        y: [26, -6, 2, -2],
                        z: [-150, -95, -75, -60],
                      }
                }
                transition={{
                  duration: reducedMotion ? 0.9 : 4.4,
                  times: reducedMotion ? undefined : [0, 0.38, 0.72, 1],
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative shrink-0 w-[92vw] max-w-[820px] aspect-video"
              >
                <div
                  className="relative h-full w-full"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 68% 72% at 50% 50%, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 94%)',
                    maskImage:
                      'radial-gradient(ellipse 68% 72% at 50% 50%, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 94%)',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/lumora-3d-camera.jpg"
                    alt=""
                    referrerPolicy="no-referrer"
                    decoding="sync"
                    fetchPriority="high"
                    className="h-full w-full object-contain brightness-95 contrast-105"
                  />

                  {/* Subtle warm golden lens flare breathing inside the prime lens glass */}
                  {!reducedMotion && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: [0, 0.65, 0.25, 0.55], scale: [0.7, 1.12, 0.95, 1.18] }}
                      transition={{
                        duration: 3.6,
                        delay: 0.65,
                        times: [0, 0.35, 0.68, 1],
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="pointer-events-none absolute left-[64%] top-[55%] h-[28%] w-[20%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(255, 232, 178, 0.52) 0%, rgba(198, 160, 96, 0.22) 45%, rgba(0, 0, 0, 0) 75%)',
                      }}
                    />
                  )}
                </div>

                {/* Subtle center vignette behind the LUMORA letters so gold typography stays razor-sharp */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[6%] top-[34%] h-[34%] rounded-full blur-2xl"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(6, 6, 5, 0.58) 0%, rgba(6, 6, 5, 0.24) 52%, rgba(6, 6, 5, 0) 80%)',
                  }}
                />
              </motion.div>
            </div>

            {/* 1–3s: 3D Metallic LUMORA Logo */}
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateX: 24, rotateY: -10, scale: 0.88, y: 18 }
              }
              animate={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, rotateX: 0, rotateY: 0, scale: 1, y: 0 }
              }
              transition={{
                duration: reducedMotion ? 0.7 : 1.9,
                delay: reducedMotion ? 0 : 0.75,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 lumora-3d-preserve"
            >
              {/* Layered 3D Metallic Extrusion Stack */}
              <div className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="lumora-3d-extrude font-editorial text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-semibold tracking-[0.26em] sm:tracking-[0.3em] pl-[0.26em] sm:pl-[0.3em] leading-none block"
                >
                  LUMORA
                </span>

                {/* Main Specular Champagne-Gold Metallic Face */}
                <h1 className="lumora-gold-metal font-editorial text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-semibold tracking-[0.26em] sm:tracking-[0.3em] pl-[0.26em] sm:pl-[0.3em] leading-none absolute inset-0">
                  LUMORA
                </h1>

                {/* Subtle Metallic Light Reflection Sweep */}
                {!reducedMotion && (
                  <span
                    aria-hidden="true"
                    className="lumora-metal-sheen font-editorial text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-semibold tracking-[0.26em] sm:tracking-[0.3em] pl-[0.26em] sm:pl-[0.3em] leading-none absolute inset-0 pointer-events-none"
                  >
                    LUMORA
                  </span>
                )}
              </div>

              {/* Subtle grounded shadow beneath 3D logo */}
              <div
                aria-hidden="true"
                className="mx-auto mt-3 sm:mt-4 h-3 w-[72%] rounded-full blur-xl opacity-70"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(184, 154, 105, 0.32) 0%, rgba(0, 0, 0, 0.9) 65%, transparent 100%)',
                }}
              />
            </motion.div>

            {/* 3–4s: Tagline fades in directly below LUMORA */}
            <motion.p
              initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0.5 : 0.95,
                delay: reducedMotion ? 0.3 : 2.75,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 mt-4 sm:mt-6 font-sans text-[11px] sm:text-xs md:text-[13px] font-medium tracking-[0.34em] sm:tracking-[0.42em] pl-[0.34em] sm:pl-[0.42em] text-[#E6D3B0]/90"
            >
              WHERE MOMENTS BECOME FOREVER.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
