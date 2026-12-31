'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Instagram, CheckCircle2, Send, Loader2 } from 'lucide-react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import { FAQ_ITEMS } from '@/lib/data/faq';
import { generateDemoId } from '@/lib/utils';
import { FAQAccordion } from './FAQAccordion';
import { EditorialHeading, EditorialText, HairlineRule } from './MotionPrimitives';

export function ContactView() {
  const searchParams = useSearchParams();
  const { settings, addInquiry, pushToast } = useDemoStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [subject, setSubject] = useState(searchParams.get('subject') || 'Wedding Photography Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      addInquiry({
        id: generateDemoId('INQ'),
        createdAt: new Date().toISOString(),
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || 'Demo Placeholder',
        eventDate: eventDate || 'Flexible',
        subject: subject.trim() || 'General Inquiry',
        message: message.trim(),
        status: 'New',
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setEventDate('');
      setMessage('');
    } catch {
      setError('We could not save your inquiry locally. Please try again.');
    } finally {
      window.setTimeout(() => setIsSubmitting(false), 320);
    }
  };

  const inputClass =
    'lux-input w-full rounded-sm border border-[#EAE4DA] bg-[#F8F6F1] px-4 py-2.5 text-sm text-[#191919] placeholder:text-[#777777] focus:outline-none';

  return (
    <div className="bg-[#F8F6F1]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-12 border-b border-[#EAE4DA]">
        <HairlineRule className="w-12 mb-4" />
        <EditorialText className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3" delay={0.04}>
          Contact · Fictional Studio Details
        </EditorialText>
        <EditorialHeading as="h1" className="font-editorial text-4xl sm:text-6xl font-medium text-[#191919] leading-[1.08] mb-3">
          Let&apos;s Begin Your Story
        </EditorialHeading>
        <EditorialText className="text-sm sm:text-base text-[#5F5A53] max-w-2xl" delay={0.1}>
          All contact addresses, phone numbers, and social buttons below are clearly marked non-functional demo
          placeholders. Inquiries submitted via the form are stored locally inside the Demo Admin Dashboard.
        </EditorialText>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Info & Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-8 space-y-5">
              <h2 className="font-editorial text-3xl text-[#191919]">Studio Details (Demo)</h2>

              <div className="flex items-start gap-3.5 text-sm">
                <MapPin className="h-4 w-4 text-[#9B7D4E] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#191919]">Studio Address (Placeholder)</p>
                  <p className="text-[#5F5A53] mt-0.5 leading-relaxed">{settings.addressPlaceholder}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Phone className="h-4 w-4 text-[#9B7D4E] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#191919]">Telephone (Non-Functional Demo)</p>
                  <p className="text-[#5F5A53] tabular-nums mt-0.5">{settings.phonePlaceholder}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Mail className="h-4 w-4 text-[#9B7D4E] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#191919]">Email (Placeholder)</p>
                  <p className="text-[#5F5A53] mt-0.5">{settings.emailPlaceholder}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-sm">
                <Clock className="h-4 w-4 text-[#9B7D4E] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#191919]">Business Hours</p>
                  <p className="text-[#5F5A53] mt-0.5">{settings.businessHours}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE4DA] flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => pushToast('Demo Notice: WhatsApp integration is disabled in this fictional showcase.', 'neutral')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#191919] px-5 py-2.5 text-xs font-medium text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp (Demo)</span>
                </button>
                <button
                  type="button"
                  onClick={() => pushToast('Demo Notice: Instagram link is a fictional placeholder.', 'neutral')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#EAE4DA] px-5 py-2.5 text-xs font-medium text-[#191919] hover:border-[#191919] transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Instagram (Demo)</span>
                </button>
              </div>
            </div>

            {/* Editorial Map Placeholder */}
            <div className="rounded-sm border border-[#EAE4DA] bg-[#EAE4DA]/60 p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#B89A69_1px,transparent_1px)] [background-size:18px_18px]" aria-hidden="true" />
              <div className="relative z-10 py-6 space-y-2">
                <div className="h-11 w-11 rounded-full bg-[#191919] text-[#B89A69] mx-auto flex items-center justify-center">
                  <MapPin className="h-5 w-5" />
                </div>
                <p className="font-editorial text-2xl text-[#191919]">Mumbai, Maharashtra, India</p>
                <p className="text-xs text-[#5F5A53] max-w-xs mx-auto">
                  Interactive Map Placeholder · Fictional studio location for demonstration only.
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-8 lg:p-10">
            <h2 className="font-editorial text-3xl text-[#191919] mb-2">Send a Demo Inquiry</h2>
            <p className="text-sm text-[#5F5A53] mb-7">
              This form validates your inputs and saves a sample customer inquiry visible inside the Demo Admin
              Dashboard.
            </p>

            <AnimatePresence mode="wait">
              {submitted && (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, y: -8, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-6 p-4 rounded-sm bg-[#EEF6F0] border border-[#B9D8C3] flex items-start gap-3 text-sm text-[#1D5B36]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Demo inquiry saved locally.</p>
                    <p className="text-xs mt-0.5">Open the Demo Admin Dashboard under Customer Details to review it.</p>
                  </div>
                </motion.div>
              )}

              {error && (
                <motion.p
                  key="contact-error"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mb-4 text-xs text-[#B33A2C] bg-[#FDF0EE] border border-[#ECC5BF] rounded-sm px-4 py-2.5"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#191919] mb-1.5">Full Name *</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name (Demo)"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#191919] mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#191919] mb-1.5">Phone (Optional Demo)</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="90000 00000"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#191919] mb-1.5">Preferred Wedding Date</label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#191919] mb-1.5">Subject</label>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#191919] mb-1.5">Message *</label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your celebrations, cities, and photography preferences."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group lux-btn inline-flex items-center gap-2 rounded-full bg-[#191919] px-7 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] disabled:opacity-65"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Saving Inquiry…</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    <span>Send Demo Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Complete 12-Question FAQ Section */}
      <section className="bg-white border-t border-[#EAE4DA] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <HairlineRule className="w-10 mb-3" />
            <EditorialText className="text-xs tracking-[0.14em] text-[#9B7D4E] font-medium mb-2" delay={0.04}>
              Frequently Asked Questions · Demo Policies
            </EditorialText>
            <EditorialHeading className="font-editorial text-3xl sm:text-5xl font-medium text-[#191919]">
              Everything You Need to Know
            </EditorialHeading>
          </div>
          <FAQAccordion items={FAQ_ITEMS} showCategoryFilter />
        </div>
      </section>
    </div>
  );
}
