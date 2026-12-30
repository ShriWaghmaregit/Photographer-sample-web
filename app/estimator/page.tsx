import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { PriceEstimator } from '@/components/PriceEstimator';
import { PageFade } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Instant Price Estimator',
  description:
    'Calculate an instant illustrative wedding photography estimate across events, coverage styles, days, packages, and add-ons.',
};

export default function EstimatorPage() {
  return (
    <PageFade>
      <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center text-sm text-[#5F5A53]">Loading estimator…</div>}>
        <PriceEstimator />
      </Suspense>
    </PageFade>
  );
}
