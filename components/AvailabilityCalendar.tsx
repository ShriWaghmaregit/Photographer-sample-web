'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, ArrowRight, CheckCircle2, XCircle, Clock, Ban } from 'lucide-react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import type { AvailabilityStatus } from '@/lib/types';
import { cn, formatReadableDate } from '@/lib/utils';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function pad(n: number) {
  return String(n).padStart(2, '0');
}

function getStatusMeta(status: AvailabilityStatus) {
  switch (status) {
    case 'available':
      return {
        label: 'Available',
        cellBg: 'bg-[#EEF6F0] border-[#B9D8C3] text-[#1D5B36] hover:border-[#2E6B47]',
        dot: 'bg-[#2E6B47]',
        icon: CheckCircle2,
      };
    case 'booked':
      return {
        label: 'Booked',
        cellBg: 'bg-[#FDF0EE] border-[#ECC5BF] text-[#8E2B20]',
        dot: 'bg-[#B33A2C]',
        icon: XCircle,
      };
    case 'pending':
      return {
        label: 'Pending',
        cellBg: 'bg-[#FEF6E8] border-[#EAD09D] text-[#8C5A12]',
        dot: 'bg-[#C98520]',
        icon: Clock,
      };
    default:
      return {
        label: 'Unavailable',
        cellBg: 'bg-[#EFECE7] border-[#D9D3C9] text-[#5F5A53]',
        dot: 'bg-[#8A847B]',
        icon: Ban,
      };
  }
}

export function AvailabilityCalendar() {
  const { calendar } = useDemoStore();
  // Start on February 2027 to showcase exact requested sample dates immediately
  const [year, setYear] = useState(2027);
  const [month, setMonth] = useState(1); // 0-indexed -> 1 = February
  const [selectedDate, setSelectedDate] = useState<string>('2027-02-08');

  const statusMap = useMemo(() => {
    const map = new Map<string, { status: AvailabilityStatus; note?: string }>();
    calendar.forEach((entry) => map.set(entry.date, { status: entry.status, note: entry.note }));
    return map;
  }, [calendar]);

  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDayOfWeek }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const getDateStatus = (iso: string): { status: AvailabilityStatus; note?: string } => {
    return statusMap.get(iso) ?? { status: 'available', note: 'Open for demo booking inquiry' };
  };

  const selectedMeta = getDateStatus(selectedDate);
  const SelectedStatusUI = getStatusMeta(selectedMeta.status);
  const SelectedIcon = SelectedStatusUI.icon;

  // Quick highlights for current displayed month
  const monthHighlights = useMemo(() => {
    const prefix = `${year}-${pad(month + 1)}-`;
    return calendar
      .filter((c) => c.date.startsWith(prefix))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 8);
  }, [calendar, year, month]);

  return (
    <div className="bg-[#F8F6F1]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-10 border-b border-[#EAE4DA]">
        <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3">
          Date Availability · Simulated Demo Calendar
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl font-medium text-[#191919] leading-[1.08] mb-3">
          Check Your Wedding Date
        </h1>
        <p className="text-sm sm:text-base text-[#5F5A53] max-w-2xl">
          All availability shown below is simulated demonstration data stored locally. Select any available date to
          launch the booking form with your date pre-filled.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Calendar Grid */}
          <div className="lg:col-span-8 rounded-sm border border-[#EAE4DA] bg-white p-5 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-editorial text-3xl text-[#191919] tabular-nums">
                  {MONTH_NAMES[month]} {year}
                </h2>
                <p className="text-xs text-[#5F5A53] mt-0.5">Tap any day to inspect demo status</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevMonth}
                  aria-label="Previous month"
                  className="h-10 w-10 rounded-full border border-[#EAE4DA] flex items-center justify-center text-[#191919] hover:bg-[#EAE4DA] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setYear(2027);
                    setMonth(1);
                    setSelectedDate('2027-02-08');
                  }}
                  className="px-3.5 py-2 rounded-full border border-[#EAE4DA] text-xs font-medium text-[#191919] hover:border-[#B89A69] transition-colors whitespace-nowrap"
                >
                  Feb 2027
                </button>
                <button
                  type="button"
                  onClick={nextMonth}
                  aria-label="Next month"
                  className="h-10 w-10 rounded-full border border-[#EAE4DA] flex items-center justify-center text-[#191919] hover:bg-[#EAE4DA] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-5 mb-5 border-b border-[#EAE4DA] text-xs text-[#5F5A53]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2E6B47]" /> Available
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#B33A2C]" /> Booked
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C98520]" /> Pending
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#8A847B]" /> Unavailable
              </span>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2 mb-2 text-center text-[11px] font-medium text-[#5F5A53]">
              {WEEKDAYS.map((wd) => (
                <div key={wd} className="py-1.5">
                  {wd}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {cells.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="aspect-square" />;
                }
                const iso = `${year}-${pad(month + 1)}-${pad(day)}`;
                const entry = getDateStatus(iso);
                const meta = getStatusMeta(entry.status);
                const isSelected = selectedDate === iso;

                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => setSelectedDate(iso)}
                    aria-label={`${formatReadableDate(iso)} — ${meta.label}`}
                    aria-pressed={isSelected}
                    className={cn(
                      'relative aspect-square rounded-sm border p-1 sm:p-2 flex flex-col items-center justify-center transition-all tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[#191919]',
                      meta.cellBg,
                      isSelected && 'ring-2 ring-[#191919] ring-offset-1 font-semibold'
                    )}
                  >
                    <span className="text-sm sm:text-base">{day}</span>
                    <span className={cn('mt-1 h-1.5 w-1.5 rounded-full', meta.dot)} aria-hidden="true" />
                    <span className="hidden md:block text-[9px] leading-none mt-1 opacity-80">
                      {meta.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selection Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs text-[#9B7D4E] font-medium mb-3">
                <CalendarIcon className="h-4 w-4" />
                <span>Selected Date (Demo)</span>
              </div>
              <h3 className="font-editorial text-3xl text-[#191919] tabular-nums mb-3">
                {formatReadableDate(selectedDate)}
              </h3>

              <div
                className={cn(
                  'inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border text-xs font-medium mb-4',
                  SelectedStatusUI.cellBg
                )}
              >
                <SelectedIcon className="h-3.5 w-3.5" />
                <span>Status: {SelectedStatusUI.label}</span>
              </div>

              <p className="text-sm text-[#5F5A53] leading-relaxed mb-6">
                {selectedMeta.note || 'Open for demonstration booking inquiry.'}
              </p>

              {selectedMeta.status === 'available' ? (
                <div className="space-y-2.5">
                  <Link
                    href={`/booking?date=${encodeURIComponent(selectedDate)}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#191919] px-5 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] transition-colors"
                  >
                    <span>Proceed to Booking</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/estimator?date=${encodeURIComponent(selectedDate)}`}
                    className="w-full inline-flex items-center justify-center rounded-full border border-[#EAE4DA] px-5 py-2.5 text-xs font-medium text-[#191919] hover:border-[#191919] transition-colors"
                  >
                    Calculate Estimate First
                  </Link>
                </div>
              ) : selectedMeta.status === 'pending' ? (
                <div className="space-y-3">
                  <p className="text-xs text-[#5F5A53]">
                    This sample date has a temporary hold. You may still submit a waitlist demo inquiry.
                  </p>
                  <Link
                    href={`/booking?date=${encodeURIComponent(selectedDate)}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#191919] px-5 py-3 text-xs font-medium text-[#191919] hover:bg-[#191919] hover:text-[#F8F6F1] transition-colors"
                  >
                    <span>Join Demo Waitlist</span>
                  </Link>
                </div>
              ) : (
                <p className="text-xs text-[#5F5A53] p-3.5 rounded-sm bg-[#F8F6F1]">
                  Please pick a green <strong className="text-[#1D5B36]">Available</strong> date (for example 08, 12, 18,
                  or 25 February 2027) to continue with booking.
                </p>
              )}
            </div>

            {/* Monthly Sample Highlights */}
            {monthHighlights.length > 0 && (
              <div className="rounded-sm border border-[#EAE4DA] bg-white p-6">
                <h4 className="text-xs font-semibold tracking-[0.1em] text-[#191919] mb-4">
                  Featured Dates · {MONTH_NAMES[month]} {year}
                </h4>
                <ul className="divide-y divide-[#EAE4DA] text-xs">
                  {monthHighlights.map((entry) => {
                    const meta = getStatusMeta(entry.status);
                    return (
                      <li key={entry.date}>
                        <button
                          type="button"
                          onClick={() => setSelectedDate(entry.date)}
                          className="w-full py-2.5 flex items-center justify-between gap-2 text-left hover:text-[#9B7D4E] transition-colors"
                        >
                          <span className="tabular-nums font-medium text-[#191919]">
                            {formatReadableDate(entry.date)}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[#5F5A53]">
                            <span className={cn('h-2 w-2 rounded-full', meta.dot)} />
                            <span>{meta.label}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
