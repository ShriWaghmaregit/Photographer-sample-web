import type { Metadata } from 'next';
import { AvailabilityCalendar } from '@/components/AvailabilityCalendar';
import { PageFade } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Date Availability Calendar',
  description:
    'Check simulated wedding photography availability across February 2027 and reserve an available date in our demo booking workflow.',
};

export default function AvailabilityPage() {
  return (
    <PageFade>
      <AvailabilityCalendar />
    </PageFade>
  );
}
