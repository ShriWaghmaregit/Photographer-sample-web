'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import type { PackageItem } from '@/lib/types';
import { cn, formatINR } from '@/lib/utils';

export function PackageCard({ pkg }: { pkg: PackageItem }) {
  const card = (
    <article
      className={cn(
        'flex flex-col h-full rounded-[2px] p-7 sm:p-8 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border',
        pkg.popular
          ? 'bg-[#191919] text-[#F8F6F1] border-transparent'
          : 'bg-white text-[#191919] border-[#EAE4DA] hover:border-[#B89A69] hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(25,25,25,0.16)]'
      )}
    >
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 mb-2">
          <p
            className={cn(
              'text-xs tracking-[0.12em] font-medium',
              pkg.popular ? 'text-[#B89A69]' : 'text-[#5F5A53]'
            )}
          >
            {pkg.code}
            {pkg.popular ? ' · Popular Package' : ''}
          </p>
        </div>
        <h3 className="font-editorial text-3xl sm:text-4xl font-medium tracking-wide">{pkg.name}</h3>
        <p
          className={cn(
            'mt-3 text-sm leading-relaxed',
            pkg.popular ? 'text-[#F8F6F1]/75' : 'text-[#5F5A53]'
          )}
        >
          {pkg.tagline}
        </p>
      </div>

      <div
        className={cn(
          'py-5 mb-6 border-y',
          pkg.popular ? 'border-[#333333]' : 'border-[#EAE4DA]'
        )}
      >
        <p className="font-editorial text-4xl sm:text-[42px] font-medium tabular-nums">
          {formatINR(pkg.price)}
        </p>
        <p
          className={cn(
            'text-xs mt-1',
            pkg.popular ? 'text-[#F8F6F1]/65' : 'text-[#5F5A53]'
          )}
        >
          Illustrative demo price · {pkg.daysCovered} Day{pkg.daysCovered > 1 ? 's' : ''} · {pkg.editedPhotos}
        </p>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {pkg.features.map((feat) => (
          <li key={feat} className="flex items-start gap-2.5 text-sm">
            <Check
              className={cn(
                'h-4 w-4 shrink-0 mt-0.5',
                pkg.popular ? 'text-[#B89A69]' : 'text-[#9B7D4E]'
              )}
              strokeWidth={1.8}
            />
            <span className={pkg.popular ? 'text-[#F8F6F1]/90' : 'text-[#33302C]'}>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2.5">
        <Link
          href={`/booking?package=${encodeURIComponent(pkg.id)}`}
          className={cn(
            'group lux-btn inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-medium tracking-[0.06em] whitespace-nowrap',
            pkg.popular
              ? 'bg-[#B89A69] text-[#191919] hover:bg-[#F8F6F1]'
              : 'bg-[#191919] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919]'
          )}
        >
          <span>Select {pkg.name}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
        <Link
          href={`/estimator?package=${encodeURIComponent(pkg.id)}`}
          className={cn(
            'lux-btn inline-flex items-center justify-center rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.06em] border whitespace-nowrap',
            pkg.popular
              ? 'border-[#F8F6F1]/25 text-[#F8F6F1] hover:border-[#B89A69] hover:text-[#B89A69]'
              : 'border-[#EAE4DA] text-[#191919] hover:border-[#191919]'
          )}
        >
          Customize in Estimator
        </Link>
      </div>
    </article>
  );

  if (pkg.popular) {
    return (
      <div className="package-spotlight-frame h-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1">
        {card}
      </div>
    );
  }

  return card;
}
