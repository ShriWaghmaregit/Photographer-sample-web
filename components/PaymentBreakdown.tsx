'use client';

import React, { useState } from 'react';
import { CreditCard, Landmark, Smartphone, CheckCircle2 } from 'lucide-react';
import { formatINR } from '@/lib/utils';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';

export function PaymentBreakdown({ initialTotal = 120000 }: { initialTotal?: number }) {
  const { settings, pushToast } = useDemoStore();
  const [selectedTotal, setSelectedTotal] = useState(initialTotal);
  const [selectedMethod, setSelectedMethod] = useState<'UPI' | 'Bank Transfer' | 'Card'>('UPI');
  const [simulatedPaid, setSimulatedPaid] = useState(false);

  const advancePct = settings.advancePercentage || 30;
  const advanceAmount = Math.round((selectedTotal * advancePct) / 100);
  const remainingAmount = selectedTotal - advanceAmount;

  const presets = [
    { label: 'Essential', amount: 50000 },
    { label: 'Signature', amount: 120000 },
    { label: 'Luxe', amount: 200000 },
  ];

  const handleSimulateRetainer = () => {
    setSimulatedPaid(true);
    pushToast('Simulated demo retainer receipt generated. No real payment was charged.', 'success');
  };

  return (
    <div className="rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#EAE4DA]">
        <div>
          <p className="text-xs tracking-[0.12em] text-[#9B7D4E] font-medium mb-2">
            Demo Payment Preview · No Real Transactions
          </p>
          <h3 className="font-editorial text-3xl text-[#191919]">Sample Payment Schedule</h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setSelectedTotal(p.amount);
                setSimulatedPaid(false);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                selectedTotal === p.amount
                  ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                  : 'border-[#EAE4DA] text-[#5F5A53] hover:border-[#191919]'
              }`}
            >
              {p.label} ({formatINR(p.amount)})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Policies & Breakdown */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-sm bg-[#F8F6F1]">
              <p className="text-xs text-[#5F5A53] mb-1">Total Estimate</p>
              <p className="font-editorial text-2xl sm:text-3xl text-[#191919] tabular-nums">
                {formatINR(selectedTotal)}
              </p>
            </div>
            <div className="p-4 rounded-sm bg-[#191919] text-[#F8F6F1]">
              <p className="text-xs text-[#B89A69] mb-1">Illustrative Advance ({advancePct}%)</p>
              <p className="font-editorial text-2xl sm:text-3xl tabular-nums">
                {formatINR(advanceAmount)}
              </p>
            </div>
            <div className="p-4 rounded-sm bg-[#F8F6F1]">
              <p className="text-xs text-[#5F5A53] mb-1">Remaining Balance ({100 - advancePct}%)</p>
              <p className="font-editorial text-2xl sm:text-3xl text-[#191919] tabular-nums">
                {formatINR(remainingAmount)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#5F5A53] leading-relaxed">
            <div>
              <h4 className="font-medium text-[#191919] mb-1.5">Advance Payment Policy (Demo)</h4>
              <p>
                A {advancePct}% illustrative retainer locks your preferred wedding dates on the studio calendar. Date
                holds remain provisional until confirmed during consultation.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-[#191919] mb-1.5">Remaining Payment Policy (Demo)</h4>
              <p>
                The remaining {100 - advancePct}% balance is split cleanly between pre-wedding week confirmation and
                final edited gallery handover.
              </p>
            </div>
          </div>
        </div>

        {/* Simulated Checkout Box */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-sm bg-[#F8F6F1]">
          <div>
            <p className="text-xs font-medium text-[#191919] tracking-[0.08em] mb-3">
              Accepted Methods (Illustrative)
            </p>
            <div className="grid grid-cols-3 gap-2 mb-5">
              {[
                { id: 'UPI' as const, icon: Smartphone, label: 'UPI' },
                { id: 'Bank Transfer' as const, icon: Landmark, label: 'NEFT / Bank' },
                { id: 'Card' as const, icon: CreditCard, label: 'Card' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setSelectedMethod(m.id);
                    setSimulatedPaid(false);
                  }}
                  className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-sm border text-xs font-medium transition-colors ${
                    selectedMethod === m.id
                      ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                      : 'bg-white text-[#5F5A53] border-[#EAE4DA] hover:border-[#191919]'
                  }`}
                >
                  <m.icon className="h-4 w-4" strokeWidth={1.6} />
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            {simulatedPaid ? (
              <div className="p-4 rounded-sm bg-white border border-[#B89A69] text-sm space-y-1.5">
                <div className="flex items-center gap-2 text-[#191919] font-medium">
                  <CheckCircle2 className="h-4 w-4 text-[#9B7D4E]" />
                  <span>Simulated Receipt Preview</span>
                </div>
                <p className="text-xs text-[#5F5A53] tabular-nums">
                  Sample retainer {formatINR(advanceAmount)} via {selectedMethod}. Status: Demo Only — No money
                  collected or processed.
                </p>
              </div>
            ) : (
              <p className="text-xs text-[#5F5A53] leading-relaxed">
                This is a simulated interface to illustrate how couples review advance retainers before booking. No
                payment gateway is connected.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleSimulateRetainer}
            className="mt-5 w-full rounded-full bg-[#191919] px-5 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] transition-colors"
          >
            {simulatedPaid ? 'Regenerate Sample Receipt' : `Preview ${formatINR(advanceAmount)} Demo Payment`}
          </button>
        </div>
      </div>
    </div>
  );
}
