'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import type { FAQItem } from '@/lib/types';
import { cn } from '@/lib/utils';

export function FAQAccordion({
  items,
  showCategoryFilter = false,
}: {
  items: FAQItem[];
  showCategoryFilter?: boolean;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const [category, setCategory] = useState<'All' | FAQItem['category']>('All');

  const categories: ('All' | FAQItem['category'])[] = ['All', 'Booking', 'Pricing', 'Coverage', 'Delivery'];
  const filtered = category === 'All' ? items : items.filter((item) => item.category === category);

  return (
    <div>
      {showCategoryFilter && (
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'px-4 py-2 text-xs font-medium rounded-full border transition-colors whitespace-nowrap shrink-0',
                category === cat
                  ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                  : 'bg-transparent text-[#5F5A53] border-[#EAE4DA] hover:border-[#191919] hover:text-[#191919]'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-[#EAE4DA] border-y border-[#EAE4DA]">
        {filtered.map((item, idx) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="py-5">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 text-left group"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="text-xs text-[#B89A69] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-editorial text-xl sm:text-2xl text-[#191919] group-hover:text-[#9B7D4E] transition-colors">
                    {item.question}
                  </span>
                </div>
                <span className="h-8 w-8 rounded-full border border-[#EAE4DA] flex items-center justify-center shrink-0 text-[#191919] group-hover:border-[#B89A69] transition-colors">
                  {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3 pl-8 pr-6 text-sm text-[#5F5A53] leading-relaxed max-w-3xl">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
