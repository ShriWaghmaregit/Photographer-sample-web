import type { Metadata } from 'next';
import { HomeView } from '@/components/HomeView';

export const metadata: Metadata = {
  title: 'LUMORA — Wedding Stories | Every Frame Holds Forever',
  description:
    'A luxury wedding photography and cinematic filmmaking studio demonstration website featuring portfolios, packages, interactive calendar, instant estimator, booking workflow, and album tracking.',
};

export default function HomePage() {
  return <HomeView />;
}
