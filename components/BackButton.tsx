'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export function BackButton() {
  const pathname = usePathname();
  const router = useRouter();
  const [showFloating, setShowFloating] = useState(false);

  // Track internal navigation depth so Back always stays inside the site
  const prevPathRef = useRef<string | null>(null);
  const internalDepthRef = useRef(0);
  const goingBackRef = useRef(false);

  useEffect(() => {
    if (goingBackRef.current) {
      goingBackRef.current = false;
    } else if (prevPathRef.current !== null && prevPathRef.current !== pathname) {
      internalDepthRef.current += 1;
    }
    prevPathRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if (pathname === '/') {
      queueMicrotask(() => setShowFloating(false));
      return;
    }
    const onScroll = () => setShowFloating(window.scrollY > 280);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const handleBack = () => {
    if (internalDepthRef.current > 0) {
      internalDepthRef.current -= 1;
      goingBackRef.current = true;
      router.back();
    } else {
      router.push('/');
    }
  };

  if (pathname === '/') return null;

  return (
    <>
      {/* Top editorial Back bar on every section/page */}
      <div className="bg-[#F8F6F1] border-b border-[#EAE4DA]/60 no-print">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="group lux-btn inline-flex items-center gap-2 rounded-full border border-[#D8CFC0] bg-white/80 px-4 py-1.5 text-xs font-medium tracking-[0.06em] text-[#191919] hover:border-[#B89A69] hover:bg-[#191919] hover:text-[#F8F6F1] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back</span>
          </button>
        </div>
      </div>

      {/* Subtle floating glassmorphism Back button when scrolled down */}
      <AnimatePresence>
        {showFloating && (
          <motion.button
            type="button"
            onClick={handleBack}
            aria-label="Go back to previous page"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="group lux-btn fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 rounded-full border border-[#D8CFC0] bg-[#F8F6F1]/90 backdrop-blur-md px-4 py-2.5 text-xs font-medium tracking-[0.06em] text-[#191919] shadow-[0_8px_24px_rgba(25,25,25,0.1)] hover:border-[#B89A69] hover:bg-[#191919] hover:text-[#F8F6F1] cursor-pointer no-print"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
