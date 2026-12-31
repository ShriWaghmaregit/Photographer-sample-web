import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS, STUDIO_TIMELINE, SAMPLE_AWARDS } from '@/lib/data/demoData';
import { EditorialImage } from '@/components/EditorialImage';
import {
  EditorialHeading,
  EditorialText,
  HairlineRule,
  PageFade,
  Reveal,
} from '@/components/MotionPrimitives';
import { ScrollTextHighlight } from '@/components/ScrollTextHighlight';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet Aarav Mehta and the fictional 12-member creative team behind LUMORA — Wedding Stories, based in Mumbai, Maharashtra, India.',
};

export default function AboutPage() {
  return (
    <PageFade>
      <div className="bg-[#F8F6F1]">
        {/* Header */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-14 border-b border-[#EAE4DA]">
          <HairlineRule className="w-12 mb-4" />
          <EditorialText className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3" delay={0.04}>
            About the Studio · Fictional Demo Profile
          </EditorialText>
          <EditorialHeading as="h1" className="font-editorial text-4xl sm:text-6xl font-medium text-[#191919] leading-[1.08] max-w-3xl mb-6">
            LUMORA — Wedding Stories
          </EditorialHeading>
          <ScrollTextHighlight
            text="“LUMORA was created with one simple belief: every wedding deserves to be remembered beautifully. Our creative team combines artistic photography, cinematic filmmaking and emotional storytelling to preserve timeless memories.”"
            as="p"
            className="text-base sm:text-xl font-editorial text-[#191919] leading-relaxed max-w-3xl"
            baseOpacity={0.28}
            start="top 88%"
            end="bottom 58%"
          />

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-[#EAE4DA]">
            <div>
              <p className="text-xs text-[#5F5A53] mb-1">Founder</p>
              <p className="font-editorial text-2xl text-[#191919]">Aarav Mehta</p>
            </div>
            <div>
              <p className="text-xs text-[#5F5A53] mb-1">Experience</p>
              <p className="font-editorial text-2xl text-[#191919] tabular-nums">8+ Years</p>
            </div>
            <div>
              <p className="text-xs text-[#5F5A53] mb-1">Creative Team</p>
              <p className="font-editorial text-2xl text-[#191919] tabular-nums">12 Members</p>
            </div>
            <div>
              <p className="text-xs text-[#5F5A53] mb-1">Location (Fictional)</p>
              <p className="font-editorial text-2xl text-[#191919]">Mumbai, Maharashtra, India</p>
            </div>
          </div>
        </section>

        {/* Founder Introduction */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-5">
              <div className="aspect-[3/4] rounded-sm overflow-hidden">
                <EditorialImage
                  src="/images/founder_studio_portrait.jpg"
                  alt="Fictional studio founder Aarav Mehta holding a medium-format camera in the Mumbai studio"
                  objectPosition="center top"
                  className="h-full w-full"
                  fallbackTitle="Aarav Mehta · Founder"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-5">
              <p className="text-xs tracking-[0.14em] text-[#9B7D4E] font-medium">
                Founder &amp; Creative Director
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
                Aarav Mehta
              </h2>
              <p className="text-[15px] text-[#5F5A53] leading-relaxed max-w-2xl">
                After studying visual storytelling and medium-format portraiture, Aarav founded LUMORA (fictional studio)
                to bridge fine-art fashion sensibility with the warmth and soul of Indian family weddings. Over eight
                imagined seasons, his focus has stayed steady: calm direction, honest emotion, and print craftsmanship
                that endures.
              </p>
              <p className="text-[15px] text-[#5F5A53] leading-relaxed max-w-2xl">
                Whether documenting an intimate afternoon Mehendi in Mumbai or a three-day celebration inside a Udaipur
                sandstone palace, the team prioritizes quiet presence over intrusive staging.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#EAE4DA]">
                <div>
                  <h3 className="font-editorial text-2xl text-[#191919] mb-2">Our Mission</h3>
                  <p className="text-sm text-[#5F5A53] leading-relaxed">
                    To turn fleeting wedding days into cohesive visual heirlooms—honest in emotion, elevated in craft,
                    and effortless in client experience.
                  </p>
                </div>
                <div>
                  <h3 className="font-editorial text-2xl text-[#191919] mb-2">Our Vision</h3>
                  <p className="text-sm text-[#5F5A53] leading-relaxed">
                    To define contemporary editorial wedding storytelling in Mumbai, Maharashtra, India with timeless aesthetics and
                    transparent, stress-free booking.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Studio Atmosphere Band */}
        <section className="bg-white border-y border-[#EAE4DA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 aspect-[16/9] rounded-sm overflow-hidden">
                <EditorialImage
                  src="/images/hero_wedding_couple.jpg"
                  alt="Editorial wedding frame crafted inside a sandstone courtyard"
                  className="h-full w-full"
                  fallbackTitle="Heritage Location Work"
                />
              </div>
              <div className="aspect-[4/3] md:aspect-auto rounded-sm overflow-hidden">
                <EditorialImage
                  src="/images/ceremony_mehendi.jpg"
                  alt="Intimate studio detail photography of bridal gold and henna"
                  className="h-full w-full"
                  fallbackTitle="Heirloom Detail Study"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Company Journey Timeline */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-2xl mb-12">
            <HairlineRule className="w-10 mb-3" />
            <EditorialText className="text-xs tracking-[0.14em] text-[#9B7D4E] font-medium mb-2" delay={0.04}>
              Studio Journey (Demo Timeline)
            </EditorialText>
            <EditorialHeading className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Eight Seasons of Storytelling
            </EditorialHeading>
          </div>

          <div className="divide-y divide-[#EAE4DA] border-y border-[#EAE4DA]">
            {STUDIO_TIMELINE.map((step, idx) => (
              <Reveal key={step.year} delay={idx * 0.05} y={12}>
                <div className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                  <p className="md:col-span-2 font-editorial text-3xl text-[#9B7D4E] tabular-nums">
                    {step.year}
                  </p>
                  <h3 className="md:col-span-4 font-editorial text-2xl text-[#191919]">
                    {step.title}
                  </h3>
                  <p className="md:col-span-6 text-sm text-[#5F5A53] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 12 Team Members */}
        <section className="bg-[#EAE4DA]/45 border-y border-[#EAE4DA] py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <HairlineRule className="w-10 mb-3" />
              <EditorialText className="text-xs tracking-[0.14em] text-[#9B7D4E] font-medium mb-2" delay={0.04}>
                Creative Collective · Fictional Profiles
              </EditorialText>
              <EditorialHeading className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
                Meet the 12 Specialists
              </EditorialHeading>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEAM_MEMBERS.map((member, idx) => (
                <Reveal key={member.id} delay={(idx % 3) * 0.05} y={14}>
                  <div className="flex items-center gap-4 p-5 rounded-sm bg-white border border-[#EAE4DA] hover:border-[#B89A69]/60 transition-colors">
                    <div className="h-14 w-14 rounded-full bg-[#191919] text-[#B89A69] font-editorial text-lg font-semibold flex items-center justify-center shrink-0">
                      {member.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-medium text-sm text-[#191919] truncate">{member.name}</h3>
                      <p className="text-xs text-[#9B7D4E] truncate">{member.role}</p>
                      <p className="text-xs text-[#5F5A53] mt-0.5 truncate">
                        {member.specialty} · {member.experience}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Sample Awards & Recognition */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-2xl mb-10">
            <HairlineRule className="w-10 mb-3" />
            <EditorialText className="text-xs tracking-[0.14em] text-[#9B7D4E] font-medium mb-2" delay={0.04}>
              Clearly Fictional Sample Content
            </EditorialText>
            <EditorialHeading className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Sample Awards &amp; Features
            </EditorialHeading>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {SAMPLE_AWARDS.map((award, idx) => (
              <Reveal key={award.title} delay={idx * 0.05} y={14}>
                <div className="h-full p-6 rounded-sm border border-[#EAE4DA] bg-white hover:border-[#B89A69]/60 transition-colors">
                  <p className="text-xs text-[#9B7D4E] tabular-nums mb-2">{award.year}</p>
                  <h3 className="font-editorial text-2xl text-[#191919] mb-2">{award.title}</h3>
                  <p className="text-xs text-[#5F5A53]">{award.org}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 p-8 rounded-sm bg-[#191919] text-[#F8F6F1]">
            <div>
              <h3 className="font-editorial text-3xl">Ready to plan your story?</h3>
              <p className="text-sm text-[#F8F6F1]/75 mt-1">
                Browse packages or check simulated open dates across 2027.
              </p>
            </div>
            <Link
              href="/availability"
              className="inline-flex items-center gap-2 rounded-full bg-[#B89A69] px-6 py-3 text-xs font-medium tracking-[0.06em] text-[#191919] hover:bg-[#F8F6F1] transition-colors whitespace-nowrap"
            >
              <span>Check Availability</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </PageFade>
  );
}
