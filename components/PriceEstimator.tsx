'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Download, PhoneCall, ArrowRight, Check } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import {
  calculateEstimate,
  ESTIMATOR_ADDONS,
  EVENT_PRICING,
  EXTRA_DAY_RATE,
  PHOTOGRAPHY_TYPE_PRICING,
} from '@/lib/pricingCalculator';
import { cn, formatINR } from '@/lib/utils';

export function PriceEstimator() {
  const searchParams = useSearchParams();
  const { packages, settings, pushToast } = useDemoStore();

  const initialPkgParam = searchParams.get('package');
  const initialDateParam = searchParams.get('date') || '';
  const initialPkg: 'essential' | 'signature' | 'luxe' =
    initialPkgParam === 'signature' || initialPkgParam === 'luxe' ? initialPkgParam : 'essential';

  const [selectedPkg, setSelectedPkg] = useState<'essential' | 'signature' | 'luxe'>(initialPkg);
  const [events, setEvents] = useState<string[]>(['Wedding']);
  const [photographyTypes, setPhotographyTypes] = useState<string[]>(['Traditional', 'Drone']);
  const [durationDays, setDurationDays] = useState<number>(initialPkg === 'luxe' ? 3 : 2);
  const [addons, setAddons] = useState<string[]>(['Premium Album']);

  const breakdown = useMemo(
    () =>
      calculateEstimate(
        {
          events,
          photographyTypes,
          durationDays,
          packageId: selectedPkg,
          addons,
        },
        packages,
        settings.advancePercentage
      ),
    [events, photographyTypes, durationDays, selectedPkg, addons, packages, settings.advancePercentage]
  );

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    if (list.includes(value)) {
      if (value === 'Wedding' && list.length === 1) return;
      setter(list.filter((i) => i !== value));
    } else {
      setter([...list, value]);
    }
  };

  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF();
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.text('LUMORA — Wedding Stories', 20, 24);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(110);
      doc.text('ILLUSTRATIVE DEMO ESTIMATE — NOT AN OFFICIAL QUOTATION', 20, 32);

      doc.setDrawColor(184, 154, 105);
      doc.line(20, 37, 190, 37);

      doc.setTextColor(25);
      doc.setFontSize(12);
      doc.text(`Selected Package: ${breakdown.basePackageName}`, 20, 48);
      doc.text(`Duration: ${durationDays} Day(s) (incl. ${breakdown.includedDays} day(s))`, 20, 56);
      if (initialDateParam) {
        doc.text(`Preferred Date: ${initialDateParam}`, 20, 64);
      }

      let y = initialDateParam ? 78 : 70;
      doc.setFont('helvetica', 'bold');
      doc.text('Itemized Demo Breakdown', 20, y);
      y += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);

      const line = (label: string, val: string) => {
        doc.text(label, 22, y);
        doc.text(val, 188, y, { align: 'right' });
        y += 8;
      };

      line(`Base Package (${breakdown.basePackageName})`, `INR ${breakdown.basePackagePrice.toLocaleString('en-IN')}`);
      if (breakdown.extraDays > 0) {
        line(`Extra Coverage Days (${breakdown.extraDays} x ${EXTRA_DAY_RATE.toLocaleString('en-IN')})`, `INR ${breakdown.extraDaysCost.toLocaleString('en-IN')}`);
      }
      breakdown.eventDetails.forEach((ev) => {
        line(`Event: ${ev.label}`, ev.cost > 0 ? `INR ${ev.cost.toLocaleString('en-IN')}` : 'Included');
      });
      breakdown.photographyTypeDetails.forEach((pt) => {
        line(`Coverage: ${pt.label}`, pt.cost > 0 ? `INR ${pt.cost.toLocaleString('en-IN')}` : 'Included');
      });
      breakdown.addonDetails.forEach((ad) => {
        line(`Add-on: ${ad.label}`, ad.cost > 0 ? `INR ${ad.cost.toLocaleString('en-IN')}` : 'Included');
      });

      y += 4;
      doc.line(20, y, 190, y);
      y += 10;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      line('Estimated Total (Demo)', `INR ${breakdown.total.toLocaleString('en-IN')}`);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      line(`Illustrative Advance (${settings.advancePercentage}%)`, `INR ${breakdown.advanceAmount.toLocaleString('en-IN')}`);
      line('Remaining Balance', `INR ${breakdown.remainingAmount.toLocaleString('en-IN')}`);

      y += 12;
      doc.setTextColor(110);
      doc.setFontSize(9);
      doc.text('Disclaimer: Final quotation will be confirmed after consultation. Fictional demonstration data.', 20, y);

      doc.save('LUMORA-Demo-Wedding-Estimate.pdf');
      pushToast('Demo estimate PDF downloaded.', 'success');
    } catch {
      pushToast('Unable to generate PDF in this browser context.', 'warning');
    }
  };

  const bookingQuery = new URLSearchParams({
    package: selectedPkg,
    days: String(durationDays),
    estimate: String(breakdown.total),
    ...(initialDateParam ? { date: initialDateParam } : {}),
  }).toString();

  return (
    <div className="bg-[#F8F6F1]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-10 border-b border-[#EAE4DA]">
        <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3">
          Instant Price Estimator · Live Demo Calculator
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl font-medium text-[#191919] leading-[1.08] mb-3">
          Estimate Your Wedding Story
        </h1>
        <p className="text-sm sm:text-base text-[#5F5A53] max-w-2xl">
          Toggle events, coverage styles, duration, and heirloom add-ons to preview an instant illustrative breakdown.
          Final quotation will be confirmed after consultation.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Package */}
            <div className="rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-7">
              <h2 className="font-editorial text-2xl text-[#191919] mb-4">01. Choose Base Package</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {packages.map((pkg) => {
                  const active = selectedPkg === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkg(pkg.id as 'essential' | 'signature' | 'luxe')}
                      className={cn(
                        'p-4 rounded-sm border text-left transition-colors',
                        active
                          ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                          : 'bg-[#F8F6F1] text-[#191919] border-[#EAE4DA] hover:border-[#B89A69]'
                      )}
                    >
                      <p className={cn('text-[11px] mb-1', active ? 'text-[#B89A69]' : 'text-[#5F5A53]')}>
                        {pkg.daysCovered} Day{pkg.daysCovered > 1 ? 's' : ''} Included
                      </p>
                      <p className="font-editorial text-2xl">{pkg.name}</p>
                      <p className="text-sm tabular-nums mt-1 opacity-90">{formatINR(pkg.price)}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Duration */}
            <div className="rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-7">
              <h2 className="font-editorial text-2xl text-[#191919] mb-1">02. Wedding Duration</h2>
              <p className="text-xs text-[#5F5A53] mb-4">
                Additional days beyond your package are calculated at {formatINR(EXTRA_DAY_RATE)} / day.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { val: 1, label: '1 Day' },
                  { val: 2, label: '2 Days' },
                  { val: 3, label: '3 Days' },
                  { val: 4, label: '4+ Days' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setDurationDays(opt.val)}
                    className={cn(
                      'py-3 px-4 rounded-sm border text-sm font-medium transition-colors',
                      durationDays === opt.val
                        ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                        : 'bg-[#F8F6F1] text-[#191919] border-[#EAE4DA] hover:border-[#B89A69]'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Wedding Events */}
            <div className="rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-7">
              <h2 className="font-editorial text-2xl text-[#191919] mb-4">03. Wedding Events</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EVENT_PRICING.map((ev) => {
                  const active = events.includes(ev.id);
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => toggleItem(events, ev.id, setEvents)}
                      className={cn(
                        'p-3.5 rounded-sm border flex items-center justify-between gap-2 text-left transition-colors',
                        active
                          ? 'bg-[#F8F6F1] border-[#191919]'
                          : 'bg-white border-[#EAE4DA] hover:border-[#B89A69]'
                      )}
                    >
                      <span className="flex items-center gap-2.5 text-sm text-[#191919]">
                        <span
                          className={cn(
                            'h-4 w-4 rounded-sm border flex items-center justify-center shrink-0',
                            active ? 'bg-[#191919] border-[#191919] text-[#F8F6F1]' : 'border-[#C6BEB2]'
                          )}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                        <span>{ev.label}</span>
                      </span>
                      <span className="text-xs text-[#5F5A53] tabular-nums shrink-0">
                        {ev.cost === 0 ? 'Base' : `+${formatINR(ev.cost)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Photography Type */}
            <div className="rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-7">
              <h2 className="font-editorial text-2xl text-[#191919] mb-4">04. Photography &amp; Film Type</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PHOTOGRAPHY_TYPE_PRICING.map((pt) => {
                  const active = photographyTypes.includes(pt.id);
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => toggleItem(photographyTypes, pt.id, setPhotographyTypes)}
                      className={cn(
                        'p-3.5 rounded-sm border flex items-center justify-between gap-2 text-left transition-colors',
                        active
                          ? 'bg-[#F8F6F1] border-[#191919]'
                          : 'bg-white border-[#EAE4DA] hover:border-[#B89A69]'
                      )}
                    >
                      <span className="flex items-center gap-2.5 text-sm text-[#191919]">
                        <span
                          className={cn(
                            'h-4 w-4 rounded-sm border flex items-center justify-center shrink-0',
                            active ? 'bg-[#191919] border-[#191919] text-[#F8F6F1]' : 'border-[#C6BEB2]'
                          )}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                        <span>{pt.label}</span>
                      </span>
                      <span className="text-xs text-[#5F5A53] tabular-nums shrink-0">
                        {pt.cost === 0 ? 'Base' : `+${formatINR(pt.cost)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Additional Services */}
            <div className="rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-7">
              <h2 className="font-editorial text-2xl text-[#191919] mb-4">05. Additional Services</h2>
              <div className="grid grid-cols-1 gap-3">
                {ESTIMATOR_ADDONS.map((ad) => {
                  const active = addons.includes(ad.id);
                  return (
                    <button
                      key={ad.id}
                      type="button"
                      onClick={() => toggleItem(addons, ad.id, setAddons)}
                      className={cn(
                        'p-4 rounded-sm border flex items-center justify-between gap-4 text-left transition-colors',
                        active
                          ? 'bg-[#F8F6F1] border-[#191919]'
                          : 'bg-white border-[#EAE4DA] hover:border-[#B89A69]'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={cn(
                            'mt-0.5 h-4 w-4 rounded-sm border flex items-center justify-center shrink-0',
                            active ? 'bg-[#191919] border-[#191919] text-[#F8F6F1]' : 'border-[#C6BEB2]'
                          )}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-[#191919]">{ad.label}</p>
                          <p className="text-xs text-[#5F5A53]">{ad.description}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#9B7D4E] tabular-nums shrink-0">
                        +{formatINR(ad.cost)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Summary Panel */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-sm bg-[#191919] text-[#F8F6F1] p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#B89A69] font-medium mb-1">
                Live Estimate Breakdown (Demo)
              </p>
              <h2 className="font-editorial text-3xl">{breakdown.basePackageName} Collection</h2>
              {initialDateParam && (
                <p className="text-xs text-[#F8F6F1]/70 mt-1 tabular-nums">
                  Preferred Date: {initialDateParam}
                </p>
              )}
            </div>

            <div className="space-y-3 text-sm border-y border-white/15 py-5">
              <div className="flex justify-between gap-4">
                <span className="text-[#F8F6F1]/80">Base Package ({breakdown.basePackageName})</span>
                <span className="tabular-nums font-medium">{formatINR(breakdown.basePackagePrice)}</span>
              </div>

              {breakdown.extraDays > 0 && (
                <div className="flex justify-between gap-4">
                  <span className="text-[#F8F6F1]/80">
                    Extra Day{breakdown.extraDays > 1 ? 's' : ''} ({breakdown.extraDays} × {formatINR(EXTRA_DAY_RATE)})
                  </span>
                  <span className="tabular-nums">{formatINR(breakdown.extraDaysCost)}</span>
                </div>
              )}

              {breakdown.eventDetails.map((ev) => (
                <div key={ev.label} className="flex justify-between gap-4 text-xs text-[#F8F6F1]/75">
                  <span>Event · {ev.label}</span>
                  <span className="tabular-nums">{ev.cost > 0 ? formatINR(ev.cost) : 'Included'}</span>
                </div>
              ))}

              {breakdown.photographyTypeDetails.map((pt) => (
                <div key={pt.label} className="flex justify-between gap-4 text-xs text-[#F8F6F1]/75">
                  <span>Style · {pt.label}</span>
                  <span className="tabular-nums">{pt.cost > 0 ? formatINR(pt.cost) : 'Included'}</span>
                </div>
              ))}

              {breakdown.addonDetails.map((ad) => (
                <div key={ad.label} className="flex justify-between gap-4 text-xs text-[#F8F6F1]/75">
                  <span>Add-on · {ad.label}</span>
                  <span className="tabular-nums">{ad.cost > 0 ? formatINR(ad.cost) : 'Included'}</span>
                </div>
              ))}
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs tracking-[0.12em] text-[#B89A69]">Estimated Total</span>
                <span className="font-editorial text-4xl sm:text-5xl tabular-nums">
                  {formatINR(breakdown.total)}
                </span>
              </div>
              <div className="mt-2 flex justify-between text-xs text-[#F8F6F1]/65 tabular-nums">
                <span>Illustrative {settings.advancePercentage}% Advance: {formatINR(breakdown.advanceAmount)}</span>
                <span>Balance: {formatINR(breakdown.remainingAmount)}</span>
              </div>
            </div>

            <p className="text-[11px] text-[#F8F6F1]/60 leading-relaxed">
              Disclaimer: Final quotation will be confirmed after consultation. All pricing above is simulated demo
              data.
            </p>

            <div className="flex flex-col gap-2.5 pt-2">
              <Link
                href={`/booking?${bookingQuery}`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#B89A69] px-5 py-3 text-xs font-medium tracking-[0.06em] text-[#191919] hover:bg-[#F8F6F1] transition-colors"
              >
                <span>Continue to Booking</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleDownloadPDF}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium text-[#F8F6F1] hover:border-[#B89A69] hover:text-[#B89A69] transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Estimate PDF</span>
              </button>
              <Link
                href={`/contact?subject=${encodeURIComponent(`Consultation Call — Est. ${formatINR(breakdown.total)}`)}`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-[#F8F6F1]/85 hover:text-white transition-colors"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Request a Call</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
