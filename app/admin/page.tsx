import type { Metadata } from 'next';
import { AdminDashboard } from '@/components/AdminDashboard';
import { PageFade } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Demo Admin Dashboard',
  description:
    'Simulated studio management dashboard for LUMORA — Wedding Stories demonstrating local bookings, calendar, packages, portfolio, and album tracking.',
};

export default function AdminPage() {
  return (
    <PageFade>
      <AdminDashboard />
    </PageFade>
  );
}
