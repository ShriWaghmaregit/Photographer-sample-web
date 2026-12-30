'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface ScrollTextHighlightProps {
  text: string;
  as?: 'h2' | 'h3' | 'p';
  className?: string;
  baseOpacity?: number;
  start?: string;
  end?: string;
}

export function ScrollTextHighlight({
  text,
  as = 'h2',
  className,
  baseOpacity = 0.22,
  start = 'top 86%',
  end = 'bottom 52%',
}: ScrollTextHighlightProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const wordNodes = el.querySelectorAll<HTMLSpanElement>('[data-word]');
      if (!wordNodes.length) return;

      gsap.fromTo(
        wordNodes,
        { opacity: baseOpacity },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: el,
            start,
            end,
            scrub: 0.55,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [baseOpacity, start, end, text]);

  const Tag = as;

  return (
    <div ref={containerRef}>
      <Tag className={cn(className)}>
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <span
              data-word
              className="inline-block will-change-[opacity] transition-opacity duration-75"
            >
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </Tag>
    </div>
  );
}
