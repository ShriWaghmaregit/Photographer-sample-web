import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactView } from '@/components/ContactView';
import { PageFade } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Contact Us & FAQ',
  description:
    'Fictional contact details for LUMORA — Wedding Stories in Mumbai, Maharashtra, India, validated demo inquiry form, and 12 interactive FAQ questions.',
};

export default function ContactPage() {
  return (
    <PageFade>
      <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center text-sm text-[#5F5A53]">Loading contact page…</div>}>
        <ContactView />
      </Suspense>
    </PageFade>
  );
}
