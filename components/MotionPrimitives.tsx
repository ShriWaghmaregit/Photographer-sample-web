'use client';

import React from 'react';
import { motion } from 'motion/react';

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

export function EditorialMarquee({ items }: { items: string[] }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-[#EAE4DA] bg-[#F2EDE4] py-3.5 select-none">
      <div className="flex w-max animate-editorial-marquee items-center gap-8 whitespace-nowrap text-xs tracking-[0.18em] text-[#5F5A53]">
        {loop.map((text, idx) => (
          <React.Fragment key={`${text}-${idx}`}>
            <span className="font-medium">{text}</span>
            <span aria-hidden="true" className="text-[#B89A69]">
              ·
            </span>
          </React.Fragment>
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

