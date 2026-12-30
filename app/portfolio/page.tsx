import type { Metadata } from 'next';
import { PortfolioGallery } from '@/components/PortfolioGallery';
import { PageFade } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Explore 24 curated sample wedding photography entries across weddings, pre-weddings, Haldi, Mehendi, engagements, receptions, candid moments, and cinematic films.',
};

export default function PortfolioPage() {
  return (
    <PageFade>
      <PortfolioGallery />
    </PageFade>
  );
}
