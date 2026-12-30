import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { DemoStoreProvider } from '@/lib/store/DemoStoreProvider';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { Lumora3DIntro } from '@/components/Lumora3DIntro';
import { DemoNoticeBar } from '@/components/DemoNoticeBar';
import { Navbar } from '@/components/Navbar';
import { BackButton } from '@/components/BackButton';
import { Footer } from '@/components/Footer';
import { ToastHost } from '@/components/ToastHost';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'LUMORA — Wedding Stories | Luxury Wedding Photography Studio',
    template: '%s | LUMORA — Wedding Stories',
  },
  description:
    'Where Moments Become Forever. A luxury wedding photography and cinematic filmmaking studio website featuring portfolios, packages, date availability, instant price estimation, booking requests, and album tracking.',
  openGraph: {
    title: 'LUMORA — Wedding Stories',
    description:
      'Editorial wedding photography and cinematic filmmaking studio demonstration website. Sample content and pricing only.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LUMORA — Wedding Stories',
    description: 'Where Moments Become Forever. Fictional luxury wedding photography demonstration website.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#191919]" suppressHydrationWarning>
        <DemoStoreProvider>
          <SmoothScrollProvider>
            <Lumora3DIntro />
            <DemoNoticeBar />
            <Navbar />
            <BackButton />
            <main className="flex-1">{children}</main>
            <Footer />
            <ToastHost />
          </SmoothScrollProvider>
        </DemoStoreProvider>
      </body>
    </html>
  );
}
