import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[68vh] flex items-center justify-center bg-[#F8F6F1] px-4 py-20 text-center">
      <div className="max-w-md space-y-5">
        <p className="text-xs tracking-[0.2em] text-[#9B7D4E] font-medium">404 · Page Not Found</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#191919]">
          This frame wasn&apos;t found.
        </h1>
        <p className="text-sm text-[#5F5A53] leading-relaxed">
          The page you are looking for may have moved or no longer exists. Return home to continue exploring LUMORA.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="lux-btn group inline-flex items-center gap-2 rounded-full bg-[#191919] px-6 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
