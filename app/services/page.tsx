import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/lib/data/services';
import { ServiceCard } from '@/components/ServiceCard';
import { PageFade } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore 12 luxury wedding photography and cinematic film services by LUMORA — Wedding Stories.',
};

export default function ServicesPage() {
  return (
    <PageFade>
      <div className="bg-[#F8F6F1]">
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-12 border-b border-[#EAE4DA]">
          <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3">
            Services · 12 Specializations
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-editorial text-4xl sm:text-6xl font-medium text-[#191919] leading-[1.08] mb-4">
                Crafted for Every Chapter
              </h1>
              <p className="text-sm sm:text-base text-[#5F5A53] max-w-2xl leading-relaxed">
                From vibrant morning Haldi celebrations to quiet archival album design, every service below includes
                transparent sample inclusions and connects directly to our Instant Price Estimator.
              </p>
            </div>
            <Link
              href="/estimator"
              className="inline-flex items-center gap-2 rounded-full bg-[#191919] px-6 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] transition-colors whitespace-nowrap self-start lg:self-auto"
            >
              <span>Open Price Estimator</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Quick Jump Anchor Row */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICES.map((srv) => (
              <a
                key={srv.id}
                href={`#${srv.slug}`}
                className="px-3.5 py-1.5 rounded-full border border-[#EAE4DA] bg-white text-xs text-[#5F5A53] hover:border-[#191919] hover:text-[#191919] transition-colors whitespace-nowrap"
              >
                {srv.index}. {srv.name.replace(' Photography', '')}
              </a>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} variant="full" />
          ))}
        </section>
      </div>
    </PageFade>
  );
}
