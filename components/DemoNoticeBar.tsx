'use client';

import React from 'react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';

export function DemoNoticeBar() {
  const { settings } = useDemoStore();

  return (
    <div className="bg-[#191919] text-[#F8F6F1] text-[11px] tracking-[0.14em] py-2 px-4 text-center no-print">
      <span className="font-medium text-[#B89A69] mr-2">DEMO WEBSITE — SAMPLE CONTENT</span>
      <span className="hidden sm:inline text-[#F8F6F1]/80 tracking-[0.04em]">
        {settings.demoBannerText.replace(/^DEMO WEBSITE — SAMPLE CONTENT\s*·?\s*/i, '') ||
          'Fictional photography studio, prices, availability & reviews for demonstration only.'}
      </span>
    </div>
  );
}
