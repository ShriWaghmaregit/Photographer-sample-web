import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { BookingForm } from '@/components/BookingForm';
import { PageFade } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Start Your Booking',
  description:
    'Complete the 6-step wedding photography demo booking request form and receive a unique tracking ID linked to the Demo Admin Dashboard.',
};

export default function BookingPage() {
  return (
    <PageFade>
      <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center text-sm text-[#5F5A53]">Loading booking form…</div>}>
        <BookingForm />
      </Suspense>
    </PageFade>
  );
}
