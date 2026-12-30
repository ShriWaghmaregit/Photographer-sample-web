'use client';

import React from 'react';
import { Star } from 'lucide-react';
import type { TestimonialItem } from '@/lib/types';

export function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="flex flex-col h-full justify-between rounded-sm border border-[#EAE4DA] bg-white p-7 sm:p-8">
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-0.5" aria-label={`Sample rating: ${item.rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={i < item.rating ? 'h-3.5 w-3.5 fill-[#B89A69] text-[#B89A69]' : 'h-3.5 w-3.5 text-[#EAE4DA]'}
              />
            ))}
          </div>
          <span className="text-[11px] tracking-[0.06em] text-[#5F5A53]">Fictional Sample</span>
        </div>

        <blockquote className="font-editorial text-xl sm:text-[22px] leading-relaxed text-[#191919] italic mb-6">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <div className="pt-5 border-t border-[#EAE4DA] flex items-center gap-3.5">
        <div
          className="h-11 w-11 rounded-full bg-[#EAE4DA] text-[#191919] font-editorial text-base font-semibold flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          {item.initials}
        </div>
        <div className="min-w-0">
          <p className="font-medium text-sm text-[#191919] truncate">{item.couple}</p>
          <p className="text-xs text-[#5F5A53] truncate">
            {item.weddingType} · {item.city}
          </p>
        </div>
      </div>
    </article>
  );
}
