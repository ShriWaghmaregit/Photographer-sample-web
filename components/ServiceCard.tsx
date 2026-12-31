'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '@/lib/types';
import { formatINR } from '@/lib/utils';
import { EditorialImage } from './EditorialImage';

export function ServiceCard({
  service,
  variant = 'full',
  displayIndex,
}: {
  service: ServiceItem;
  variant?: 'preview' | 'full';
  displayIndex?: string;
}) {
  const indexLabel = displayIndex ?? service.index;

  if (variant === 'preview') {
    return (
      <Link
        href={`/services#${service.slug}`}
        className="group flex flex-col h-full rounded-sm border border-[#EAE4DA] bg-white overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#B89A69] hover:shadow-[0_18px_38px_-18px_rgba(25,25,25,0.18)]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden">
          <EditorialImage
            src={service.image}
            alt={service.imageAlt}
            objectPosition={service.objectPosition}
            tone={service.tone}
            fallbackTitle={service.name}
            className="h-full w-full"
            imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
        </div>
        <div className="p-6 flex flex-col flex-1">
          <p className="text-xs text-[#5F5A53] tabular-nums mb-2">
            {indexLabel} · From {formatINR(service.startingPrice)}
          </p>
          <h3 className="font-editorial text-2xl font-medium text-[#191919] mb-2 group-hover:text-[#9B7D4E] transition-colors">
            {service.name}
          </h3>
          <p className="text-sm text-[#5F5A53] leading-relaxed flex-1">
            {service.shortDescription}
          </p>
          <div className="mt-5 pt-4 border-t border-[#EAE4DA] group-hover:border-[#B89A69]/40 transition-colors flex items-center justify-between text-xs font-medium tracking-[0.06em] text-[#191919]">
            <span>Explore Service</span>
            <ArrowUpRight className="h-4 w-4 text-[#B89A69] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <article
      id={service.slug}
      className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-sm border border-[#EAE4DA] bg-white overflow-hidden items-stretch"
    >
      <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[360px] overflow-hidden">
        <EditorialImage
          src={service.image}
          alt={service.imageAlt}
          objectPosition={service.objectPosition}
          tone={service.tone}
          fallbackTitle={service.name}
          className="h-full w-full"
          imgClassName="hover:scale-[1.03]"
        />
      </div>

      <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
        <div>
          <p className="text-xs tracking-[0.08em] text-[#5F5A53] tabular-nums mb-2">
            {service.index} · Illustrative starting from {formatINR(service.startingPrice)}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#191919] mb-4">
            {service.name}
          </h2>
          <p className="text-sm sm:text-[15px] text-[#5F5A53] leading-relaxed max-w-2xl mb-7">
            {service.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#EAE4DA]">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.1em] text-[#191919] mb-3">
                Key Features
              </h3>
              <ul className="space-y-1.5 text-sm text-[#5F5A53]">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="text-[#B89A69] mt-0.5">—</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-[0.1em] text-[#191919] mb-3">
                What&apos;s Included
              </h3>
              <ul className="space-y-1.5 text-sm text-[#5F5A53]">
                {service.included.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <span className="text-[#B89A69] mt-0.5">—</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#EAE4DA] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-[#5F5A53]">Demo pricing · Custom scope available</span>
          <Link
            href={`/estimator?service=${encodeURIComponent(service.name)}`}
            className="lux-btn group inline-flex items-center gap-2 rounded-full bg-[#191919] px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] whitespace-nowrap shrink-0"
          >
            <span>Get Estimate</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
