'use client';

import React, { useState } from 'react';
import { Search, CheckCircle2, Clock, Circle, Truck } from 'lucide-react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import { formatReadableDate, cn } from '@/lib/utils';
import type { AlbumTrackingRecord } from '@/lib/types';

const PROCESS_STEPS = [
  { step: '01', title: 'Wedding Completed', desc: 'All ceremony footage and photographs safely backed up in duplicate.' },
  { step: '02', title: 'Photo Selection', desc: 'Couples shortlist favorite images for album spreads and wall prints.' },
  { step: '03', title: 'Photo Editing', desc: 'Individual color grading, film emulation, and subtle retouching.' },
  { step: '04', title: 'Album Designing', desc: 'Editorial page layout designed with balanced white space and narrative flow.' },
  { step: '05', title: 'Customer Approval', desc: 'Private digital proof link shared for final review before pressing.' },
  { step: '06', title: 'Album Printing', desc: 'Printed on archival cotton-rag paper and hand-bound in linen.' },
  { step: '07', title: 'Final Delivery', desc: 'Quality checked, boxed, and delivered via insured courier.' },
];

export function AlbumTracker() {
  const { albumTracking } = useDemoStore();
  const [query, setQuery] = useState('LUM-2027-001');
  const [activeRecord, setActiveRecord] = useState<AlbumTrackingRecord | null>(
    albumTracking.find((r) => r.trackingId === 'LUM-2027-001') ?? albumTracking[0] ?? null
  );
  const [notFound, setNotFound] = useState(false);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    const found = albumTracking.find((r) => r.trackingId.toUpperCase() === cleaned);
    if (found) {
      setActiveRecord(found);
      setNotFound(false);
    } else {
      setActiveRecord(null);
      setNotFound(true);
    }
  };

  const quickSelect = (id: string) => {
    setQuery(id);
    const found = albumTracking.find((r) => r.trackingId === id);
    setActiveRecord(found ?? null);
    setNotFound(!found);
  };

  return (
    <div className="bg-[#F8F6F1]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-12 border-b border-[#EAE4DA]">
        <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3">
          Album Delivery · Demonstration Tracking
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl font-medium text-[#191919] leading-[1.08] mb-4 max-w-3xl">
          Your Memories, Beautifully Delivered.
        </h1>
        <p className="text-sm sm:text-base text-[#5F5A53] max-w-2xl leading-relaxed">
          Follow every stage from the final wedding frame to the heirloom linen book arriving at your doorstep. All
          tracking identifiers and statuses below are demonstration data stored locally.
        </p>
      </section>

      {/* Live Tracking Lookup */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-8 lg:p-10 mb-14">
          <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-[#5F5A53] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter demo tracking ID (e.g. LUM-2027-001)"
                aria-label="Album tracking ID"
                className="w-full rounded-full border border-[#EAE4DA] bg-[#F8F6F1] pl-11 pr-4 py-3 text-sm text-[#191919] placeholder:text-[#777777] focus:outline-none focus:border-[#B89A69] tabular-nums"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#191919] px-7 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] transition-colors whitespace-nowrap shrink-0"
            >
              Track Album
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#5F5A53]">
            <span>Sample Tracking IDs:</span>
            {albumTracking.map((rec) => (
              <button
                key={rec.trackingId}
                type="button"
                onClick={() => quickSelect(rec.trackingId)}
                className={cn(
                  'px-3 py-1 rounded-full border tabular-nums transition-colors',
                  activeRecord?.trackingId === rec.trackingId
                    ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                    : 'border-[#EAE4DA] text-[#191919] hover:border-[#B89A69]'
                )}
              >
                {rec.trackingId}
              </button>
            ))}
          </div>

          {notFound && (
            <div className="mt-8 p-6 rounded-sm bg-[#F8F6F1] border border-[#EAE4DA] text-sm text-[#5F5A53]">
              No demonstration tracking record matched <strong className="text-[#191919]">{query}</strong>. Try{' '}
              <button
                type="button"
                onClick={() => quickSelect('LUM-2027-001')}
                className="underline text-[#9B7D4E] font-medium"
              >
                LUM-2027-001
              </button>{' '}
              or add a new tracking ID inside the Demo Admin Dashboard.
            </div>
          )}

          {activeRecord && (
            <div className="mt-10 pt-8 border-t border-[#EAE4DA]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <div>
                  <p className="text-xs text-[#5F5A53] mb-1">Tracking ID (Demo)</p>
                  <p className="font-editorial text-2xl text-[#191919] tabular-nums">{activeRecord.trackingId}</p>
                </div>
                <div>
                  <p className="text-xs text-[#5F5A53] mb-1">Couple</p>
                  <p className="font-editorial text-2xl text-[#191919]">{activeRecord.couple}</p>
                </div>
                <div>
                  <p className="text-xs text-[#5F5A53] mb-1">Package</p>
                  <p className="font-editorial text-2xl text-[#191919]">{activeRecord.packageName}</p>
                </div>
                <div>
                  <p className="text-xs text-[#5F5A53] mb-1">Expected Delivery</p>
                  <p className="font-editorial text-2xl text-[#9B7D4E] tabular-nums">
                    {formatReadableDate(activeRecord.expectedDelivery)}
                  </p>
                </div>
              </div>

              {/* Stage Progression */}
              <div className="divide-y divide-[#EAE4DA] border-y border-[#EAE4DA]">
                {activeRecord.stages.map((stage, idx) => (
                  <div
                    key={stage.name}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3.5">
                      {stage.status === 'Completed' && (
                        <CheckCircle2 className="h-5 w-5 text-[#2E6B47] shrink-0 mt-0.5" />
                      )}
                      {stage.status === 'In Progress' && (
                        <Clock className="h-5 w-5 text-[#B89A69] shrink-0 mt-0.5" />
                      )}
                      {stage.status === 'Pending' && (
                        <Circle className="h-5 w-5 text-[#C6BEB2] shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-[#191919]">
                          {idx + 1}. {stage.name}
                        </p>
                        <p className="text-xs text-[#5F5A53] mt-0.5">{stage.description}</p>
                      </div>
                    </div>
                    <div className="sm:text-right pl-8 sm:pl-0 shrink-0">
                      <p
                        className={cn(
                          'text-xs font-semibold',
                          stage.status === 'Completed' && 'text-[#2E6B47]',
                          stage.status === 'In Progress' && 'text-[#9B7D4E]',
                          stage.status === 'Pending' && 'text-[#777777]'
                        )}
                      >
                        {stage.status}
                      </p>
                      {stage.updatedAt && (
                        <p className="text-[11px] text-[#5F5A53] tabular-nums mt-0.5">{stage.updatedAt}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-5 rounded-sm bg-[#F8F6F1] flex items-start gap-3">
                <Truck className="h-5 w-5 text-[#9B7D4E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#191919] mb-1">Delivery Instructions (Demo)</p>
                  <p className="text-sm text-[#5F5A53] leading-relaxed">{activeRecord.deliveryInstructions}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 7-Step Process Overview */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.14em] text-[#9B7D4E] font-medium mb-2">
            Our Fulfillment Process
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
            Seven Thoughtful Milestones
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((s) => (
            <div key={s.step} className="p-6 rounded-sm border border-[#EAE4DA] bg-white">
              <p className="text-xs font-semibold text-[#9B7D4E] tabular-nums mb-2">{s.step}.</p>
              <h3 className="font-editorial text-2xl text-[#191919] mb-2">{s.title}</h3>
              <p className="text-sm text-[#5F5A53] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
