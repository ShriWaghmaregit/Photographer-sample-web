import type { Metadata } from 'next';
import { AlbumTracker } from '@/components/AlbumTracker';
import { PageFade } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Album Delivery & Tracking',
  description:
    'Preview LUMORA’s 7-stage heirloom album production timeline and lookup sample demo tracking ID LUM-2027-001.',
};

export default function AlbumTrackingPage() {
  return (
    <PageFade>
      <AlbumTracker />
    </PageFade>
  );
}
