'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    // Single unified loop: Lenis drives ScrollTrigger updates inside GSAP's ticker
    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    const syncScrollLock = () => {
      const isLocked =
        document.body.style.overflow === 'hidden' ||
        document.body.dataset.introLock === 'true' ||
        document.body.dataset.modalLock === 'true';
      if (isLocked) {
        lenis.stop();
      } else {
        lenis.start();
        lenis.resize();
      }
    };

    // Sync initial lock state immediately in case intro mounted before this effect
    syncScrollLock();

    const observer = new MutationObserver(syncScrollLock);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['style', 'data-intro-lock', 'data-modal-lock'],
    });

    const onResize = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Refresh ScrollTrigger once images and fonts finish settling
    const settleTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 550);

    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      lenis.off('scroll', onLenisScroll);
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // On client route navigation, recalculate scrollable height, release stray locks, and refresh ScrollTrigger
  useEffect(() => {
    if (document.body.dataset.introLock !== 'true' && document.body.dataset.modalLock !== 'true') {
      document.body.style.overflow = '';
    }
    const lenis = lenisRef.current;
    if (lenis) {
      if (document.body.dataset.introLock !== 'true' && document.body.dataset.modalLock !== 'true') {
        lenis.start();
      }
      lenis.resize();
    }
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
    return () => window.clearTimeout(refreshId);
  }, [pathname]);

  return <>{children}</>;
}
