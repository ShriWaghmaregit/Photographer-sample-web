'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView, useMotionValue, useSpring } from 'motion/react';
import gsap from 'gsap';

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageFade({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineRule({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className={['block h-px origin-left bg-[#B89A69]', className].filter(Boolean).join(' ')}
    />
  );
}

export function EditorialHeading({
  children,
  as = 'h2',
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
}) {
  const MotionTag =
    as === 'h1' ? motion.h1 : as === 'h3' ? motion.h3 : motion.h2;

  return (
    <span className="block overflow-hidden">
      <MotionTag
        initial={{ opacity: 0, y: '28%' }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
        className={className}
      >
        {children}
      </MotionTag>
    </span>
  );
}

export function EditorialText({
  children,
  className,
  delay = 0.08,
  y = 14,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.62, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.p>
  );
}

/** Smoothly counts up from zero when scrolled into view */
export function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  duration = 1.4,
  className,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

    if (prefersReduced) {
      queueMicrotask(() => setDisplayValue(target));
      return;
    }

    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: target,
      duration,
      ease: 'power3.out',
      onUpdate: () => {
        setDisplayValue(Math.round(obj.val));
      },
    });

    return () => {
      tween.kill();
    };
  }, [inView, target, duration]);

  return (
    <span ref={ref} className={['tabular-nums', className].filter(Boolean).join(' ')}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

/** Subtle magnetic pull link for primary CTA buttons (desktop fine pointers only) */
export function MagneticLink({
  href,
  children,
  className,
  strength = 0.28,
  ariaLabel,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  strength?: number;
  ariaLabel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 20, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 280, damping: 20, mass: 0.45 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia?.('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-14, Math.min(14, dx * strength)));
    y.set(Math.max(-10, Math.min(10, dy * strength)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block will-change-transform"
    >
      <Link href={href} className={className} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    </motion.div>
  );
}

/** Infinite Scroll-Velocity Marquee responding dynamically to scroll speed and direction */
export function EditorialMarquee({ items }: { items: string[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const copy = copyRef.current;
    if (!track || !copy) return;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) return;

    let position = 0;
    let direction = -1; // -1 moves left by default
    let velocityBoost = 0;
    let lastScrollY = window.scrollY;
    let copyWidth = copy.offsetWidth || 1200;

    const onResize = () => {
      copyWidth = copy.offsetWidth || 1200;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      if (Math.abs(delta) > 0.5) {
        direction = delta > 0 ? -1 : 1;
        velocityBoost = Math.min(Math.abs(delta) * 0.14, 9.5);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const baseSpeed = 0.72; // gentle luxury cruise px/frame
    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime / 16.666, 2.5);
      velocityBoost *= Math.pow(0.92, dt);
      const step = (baseSpeed + velocityBoost) * direction * dt;
      position += step;

      if (copyWidth > 0) {
        if (position <= -copyWidth) position += copyWidth;
        if (position > 0) position -= copyWidth;
      }

      track.style.transform = `translate3d(${position}px, 0, 0)`;
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const repeated = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-[#EAE4DA] bg-[#F2EDE4] py-3.5 select-none">
      <div
        ref={trackRef}
        className="flex w-max flex-nowrap items-center whitespace-nowrap text-xs tracking-[0.18em] text-[#5F5A53] will-change-transform"
      >
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            ref={copyIdx === 0 ? copyRef : undefined}
            aria-hidden={copyIdx === 1}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {repeated.map((text, idx) => (
              <React.Fragment key={`${copyIdx}-${text}-${idx}`}>
                <span className="font-medium">{text}</span>
                <span aria-hidden="true" className="text-[#B89A69]">
                  ·
                </span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LargeEditorialMarquee({
  items,
  tone = 'light',
  sticky = true,
}: {
  items: string[];
  tone?: 'light' | 'dark';
  sticky?: boolean;
}) {
  if (tone === 'dark') {
    const track = [...items, ...items];
    return (
      <div
        className={[
          'w-full overflow-hidden border-y select-none',
          sticky ? 'md:sticky md:top-[58px] z-[1]' : 'relative z-[1]',
          'bg-[#191919] border-[#2C2A27] text-[#F8F6F1]',
        ].join(' ')}
      >
        <div className="py-6 sm:py-8 lg:py-9 overflow-hidden">
          <div className="flex w-max flex-nowrap animate-editorial-marquee-run items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center gap-10 sm:gap-14 pr-10 sm:pr-14 whitespace-nowrap font-editorial text-2xl sm:text-4xl lg:text-5xl font-medium leading-[1.2] tracking-[0.08em]"
              >
                {track.map((text, idx) => (
                  <React.Fragment key={`${copy}-${text}-${idx}`}>
                    <span className="text-[#F8F6F1]">{text}</span>
                    <span aria-hidden="true" className="text-[#B89A69] text-xl sm:text-3xl leading-none">
                      ·
                    </span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const loop = [...items, ...items, ...items, ...items];
  return (
    <div
      className={[
        'w-full overflow-hidden border-y select-none',
        sticky ? 'md:sticky md:top-[58px] z-[1]' : 'relative z-[1]',
        'bg-[#EFE9DF] border-[#D9D0C1] text-[#191919]/85',
      ].join(' ')}
    >
      <div className="py-5 sm:py-7 lg:py-8">
        <div
          className="flex w-max animate-editorial-marquee items-center gap-10 sm:gap-14 whitespace-nowrap font-editorial text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[0.06em]"
          style={{ animationDuration: '46s' }}
        >
          {loop.map((text, idx) => (
            <React.Fragment key={`${text}-${idx}`}>
              <span>{text}</span>
              <span aria-hidden="true" className="text-[#B89A69] text-2xl sm:text-4xl">
                ·
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
