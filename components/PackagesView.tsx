'use client';

import React from 'react';
import Link from 'next/link';
import { Check, Minus, ArrowRight } from 'lucide-react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import { ADDITIONAL_SERVICES_PRICING, PACKAGE_COMPARISON_ROWS } from '@/lib/data/packages';
import { FAQ_ITEMS } from '@/lib/data/faq';
import { formatINR } from '@/lib/utils';
import { PackageCard } from './PackageCard';
import { PaymentBreakdown } from './PaymentBreakdown';
import { FAQAccordion } from './FAQAccordion';

function renderCell(val: string | boolean) {
  if (val === true) return <Check className="h-4 w-4 text-[#9B7D4E] mx-auto" />;
  if (val === false) return <Minus className="h-4 w-4 text-[#C6BEB2] mx-auto" />;
  return <span className="text-xs sm:text-sm text-[#191919]">{val}</span>;
}

export function PackagesView() {
  const { packages } = useDemoStore();
  const pricingFaqs = FAQ_ITEMS.filter((f) => f.category === 'Pricing' || f.category === 'Booking');

  return (
    <div className="bg-[#F8F6F1]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-12 border-b border-[#EAE4DA]">
        <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3">
          Packages &amp; Pricing · Illustrative Demo Rates
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="font-editorial text-4xl sm:text-6xl font-medium text-[#191919] leading-[1.08] mb-4">
              Curated Wedding Collections
            </h1>
            <p className="text-sm sm:text-base text-[#5F5A53] max-w-2xl leading-relaxed">
              Every displayed price is an illustrative demonstration figure and must not be treated as an actual
              quotation. Customize coverage days, films, and albums dynamically inside our estimator.
            </p>
          </div>
          <Link
            href="/booking?package=custom"
            className="inline-flex items-center gap-2 rounded-full border border-[#191919] px-6 py-3 text-xs font-medium tracking-[0.06em] text-[#191919] hover:bg-[#191919] hover:text-[#F8F6F1] transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            <span>Request Custom Package</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 3 Package Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* Compare Packages Table */}
      <section className="bg-white border-y border-[#EAE4DA] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs tracking-[0.14em] text-[#9B7D4E] font-medium mb-2">
              Side-by-Side Overview
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Compare Packages
            </h2>
          </div>

          <div className="overflow-x-auto rounded-sm border border-[#EAE4DA]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-[#F8F6F1] border-b border-[#EAE4DA]">
                  <th className="py-4 px-5 text-xs font-semibold tracking-[0.08em] text-[#5F5A53]">
                    Deliverable / Inclusion
                  </th>
                  {packages.map((pkg) => (
                    <th
                      key={pkg.id}
                      className="py-4 px-5 text-center font-editorial text-xl text-[#191919]"
                    >
                      {pkg.name}
                      <span className="block text-xs font-sans text-[#5F5A53] tabular-nums mt-0.5">
                        {formatINR(pkg.price)}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4DA]">
                {PACKAGE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F8F6F1]/55 transition-colors">
                    <td className="py-3.5 px-5 text-sm text-[#191919] font-medium">{row.feature}</td>
                    <td className="py-3.5 px-5 text-center">{renderCell(row.essential)}</td>
                    <td className="py-3.5 px-5 text-center bg-[#F8F6F1]/40">{renderCell(row.signature)}</td>
                    <td className="py-3.5 px-5 text-center">{renderCell(row.luxe)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Additional Services Pricing */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-[0.14em] text-[#9B7D4E] font-medium mb-2">
              Optional Enhancements
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Additional Services Pricing
            </h2>
          </div>
          <Link
            href="/estimator"
            className="inline-flex items-center gap-2 rounded-full bg-[#191919] px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>Try Instant Estimator</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADDITIONAL_SERVICES_PRICING.map((addon) => (
            <div
              key={addon.id}
              className="p-6 rounded-sm border border-[#EAE4DA] bg-white flex flex-col justify-between"
            >
              <div>
                <h3 className="font-editorial text-2xl text-[#191919] mb-2">{addon.name}</h3>
                <p className="text-sm text-[#5F5A53] leading-relaxed">{addon.description}</p>
              </div>
              <p className="mt-5 pt-4 border-t border-[#EAE4DA] font-editorial text-2xl text-[#9B7D4E] tabular-nums">
                + {formatINR(addon.price)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Simulated Payment Breakdown Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <PaymentBreakdown initialTotal={packages[1]?.price ?? 120000} />
      </section>

      {/* Pricing FAQ */}
      <section className="bg-white border-t border-[#EAE4DA] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs tracking-[0.14em] text-[#9B7D4E] font-medium mb-2">
              Questions &amp; Policies (Demo)
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Pricing &amp; Booking FAQ
            </h2>
          </div>
          <FAQAccordion items={pricingFaqs} />
        </div>
      </section>
    </div>
  );
}
