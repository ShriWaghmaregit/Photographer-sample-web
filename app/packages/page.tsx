import type { Metadata } from 'next';
import { PackagesView } from '@/components/PackagesView';
import { PageFade } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Packages & Pricing',
  description:
    'Explore Essential, Signature, and Luxe illustrative wedding photography packages, comparison chart, add-ons, and demo payment schedule.',
};

export default function PackagesPage() {
  return (
    <PageFade>
      <PackagesView />
    </PageFade>
  );
}
