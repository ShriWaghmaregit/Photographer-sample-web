'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, ArrowRight, CheckCircle2, Search, Check, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import { cn, formatINR, formatReadableDate, generateDemoId } from '@/lib/utils';
import type { BookingRequest } from '@/lib/types';

const SERVICE_OPTIONS = [
  'Wedding Photography',
  'Candid Photography',
  'Traditional Photography',
  'Cinematic Videography',
  'Pre-Wedding',
  'Haldi',
  'Mehendi',
  'Reception',
  'Drone Photography',
];

const bookingSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a mobile number (demo OK)'),
  whatsapp: z.string().min(7, 'Please enter a WhatsApp number (demo OK)'),
  city: z.string().min(2, 'Please enter your city'),
  brideName: z.string().min(2, 'Please enter bride name'),
  groomName: z.string().min(2, 'Please enter groom name'),
  weddingDate: z.string().min(4, 'Please choose a wedding date'),
  alternativeDate: z.string().optional(),
  weddingVenue: z.string().min(2, 'Please enter venue name or placeholder'),
  weddingCity: z.string().min(2, 'Please enter wedding city'),
  weddingType: z.string().min(2, 'Please choose wedding type'),
  services: z.array(z.string()).min(1, 'Please select at least one service'),
  selectedPackage: z.string().min(1, 'Please choose a package'),
  expectedBudget: z.string().min(1, 'Please select an expected budget range'),
  weddingDays: z.number().min(1).max(7),
  additionalRequirements: z.string().optional(),
  message: z.string().optional(),
  termsAccepted: z.boolean().refine((v) => v === true, 'Please accept the demo terms'),
  privacyAccepted: z.boolean().refine((v) => v === true, 'Please acknowledge demo privacy consent'),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const STEPS = [
  'Personal Details',
  'Wedding Details',
  'Services',
  'Package Selection',
  'Additional Info',
  'Review & Submit',
];

export function BookingForm() {
  const searchParams = useSearchParams();
  const { packages, bookings, addBooking, pushToast } = useDemoStore();

  const initialDate = searchParams.get('date') || '2027-02-08';
  const initialPkgParam = searchParams.get('package');
  const initialPkgName =
    initialPkgParam === 'luxe'
      ? 'Luxe'
      : initialPkgParam === 'signature'
      ? 'Signature'
      : initialPkgParam === 'custom'
      ? 'Custom Package'
      : 'Essential';
  const initialDays = Number(searchParams.get('days')) || (initialPkgName === 'Luxe' ? 3 : initialPkgName === 'Signature' ? 2 : 1);
  const initialEstimate = Number(searchParams.get('estimate')) || 0;

  const [step, setStep] = useState(0);
  const [submittedBooking, setSubmittedBooking] = useState<BookingRequest | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [lookupId, setLookupId] = useState('');
  const [lookupResult, setLookupResult] = useState<BookingRequest | null | 'missing'>(null);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      whatsapp: '',
      city: 'Mumbai',
      brideName: '',
      groomName: '',
      weddingDate: initialDate,
      alternativeDate: '',
      weddingVenue: '',
      weddingCity: 'Mumbai',
      weddingType: 'Traditional & Candid',
      services: ['Wedding Photography', 'Candid Photography'],
      selectedPackage: initialPkgName,
      expectedBudget: '₹1,00,000 – ₹1,50,000',
      weddingDays: initialDays,
      additionalRequirements: '',
      message: '',
      termsAccepted: false,
      privacyAccepted: false,
    },
  });

  const values = form.watch();

  const getEstimatedAmount = (): number => {
    if (initialEstimate > 0 && values.selectedPackage === initialPkgName) return initialEstimate;
    const matched = packages.find((p) => p.name.toLowerCase() === values.selectedPackage.toLowerCase());
    if (!matched) return 120000;
    const extraDays = Math.max(0, values.weddingDays - matched.daysCovered);
    return matched.price + extraDays * 15000;
  };

  const stepFields: (keyof BookingFormValues)[][] = [
    ['fullName', 'email', 'phone', 'whatsapp', 'city'],
    ['brideName', 'groomName', 'weddingDate', 'weddingVenue', 'weddingCity', 'weddingType'],
    ['services'],
    ['selectedPackage'],
    ['expectedBudget', 'weddingDays'],
    ['termsAccepted', 'privacyAccepted'],
  ];

  const handleNext = async () => {
    const valid = await form.trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const toggleService = (svc: string) => {
    const curr = form.getValues('services');
    if (curr.includes(svc)) {
      form.setValue('services', curr.filter((x) => x !== svc), { shouldValidate: true });
    } else {
      form.setValue('services', [...curr, svc], { shouldValidate: true });
    }
  };

  const onSubmit = (data: BookingFormValues) => {
    setSubmitError('');
    setIsSubmitting(true);
    try {
      const id = generateDemoId('LUM-BK');
      const newBooking: BookingRequest = {
        id,
        createdAt: new Date().toISOString(),
        status: 'Request Received',
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        whatsapp: data.whatsapp,
        city: data.city,
        brideName: data.brideName,
        groomName: data.groomName,
        weddingDate: data.weddingDate,
        alternativeDate: data.alternativeDate || '',
        weddingVenue: data.weddingVenue,
        weddingCity: data.weddingCity,
        weddingType: data.weddingType,
        services: data.services,
        selectedPackage: data.selectedPackage,
        expectedBudget: data.expectedBudget,
        weddingDays: data.weddingDays,
        additionalRequirements: data.additionalRequirements || '',
        message: data.message || '',
        estimatedAmount: getEstimatedAmount(),
      };
      addBooking(newBooking);
      setSubmittedBooking(newBooking);
      pushToast(`Demo booking ${id} saved and visible in Admin Dashboard.`, 'success');
    } catch {
      setSubmitError('Unable to save your booking request locally. Please try again.');
    } finally {
      window.setTimeout(() => setIsSubmitting(false), 320);
    }
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupId.trim().toUpperCase();
    const found = bookings.find((b) => b.id.toUpperCase() === cleaned);
    setLookupResult(found ?? 'missing');
  };

  const inputClass =
    'lux-input w-full rounded-sm border border-[#EAE4DA] bg-[#F8F6F1] px-4 py-2.5 text-sm text-[#191919] placeholder:text-[#777777] focus:outline-none';
  const labelClass = 'block text-xs font-medium text-[#191919] mb-1.5';
  const errorClass = 'text-xs text-[#B33A2C] mt-1';

  return (
    <div className="bg-[#F8F6F1]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-10 border-b border-[#EAE4DA]">
        <p className="text-xs tracking-[0.16em] text-[#9B7D4E] font-medium mb-3">
          Multi-Step Booking · Demonstration Workflow
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl font-medium text-[#191919] leading-[1.08] mb-3">
          Start Your Wedding Booking
        </h1>
        <p className="text-sm sm:text-base text-[#5F5A53] max-w-2xl">
          Requests submitted here are saved locally in your browser and appear immediately inside the Demo Admin
          Dashboard. No real bookings or confirmations are sent.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Existing Booking Status Lookup */}
        <div className="mb-10 rounded-sm border border-[#EAE4DA] bg-white p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-editorial text-2xl text-[#191919]">Check Demo Booking Status</h2>
              <p className="text-xs text-[#5F5A53]">
                Try <span className="tabular-nums font-medium text-[#191919]">LUM-BK-2027-101</span> or any newly
                submitted Booking ID.
              </p>
            </div>
            <form onSubmit={handleLookup} className="flex gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-56">
                <Search className="h-3.5 w-3.5 text-[#5F5A53] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value)}
                  placeholder="LUM-BK-2027-101"
                  className="w-full rounded-full border border-[#EAE4DA] bg-[#F8F6F1] pl-9 pr-3 py-2 text-xs tabular-nums focus:outline-none focus:border-[#B89A69]"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#191919] px-4 py-2 text-xs font-medium text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] transition-colors whitespace-nowrap"
              >
                Lookup
              </button>
            </form>
          </div>
          {lookupResult === 'missing' && (
            <p className="mt-3 text-xs text-[#B33A2C]">No demo booking found with that ID.</p>
          )}
          {lookupResult && lookupResult !== 'missing' && (
            <div className="mt-4 pt-4 border-t border-[#EAE4DA] grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <p className="text-[#5F5A53]">Booking ID</p>
                <p className="font-semibold text-[#191919] tabular-nums">{lookupResult.id}</p>
              </div>
              <div>
                <p className="text-[#5F5A53]">Couple</p>
                <p className="font-medium text-[#191919]">
                  {lookupResult.brideName} &amp; {lookupResult.groomName}
                </p>
              </div>
              <div>
                <p className="text-[#5F5A53]">Wedding Date</p>
                <p className="tabular-nums text-[#191919]">{formatReadableDate(lookupResult.weddingDate)}</p>
              </div>
              <div>
                <p className="text-[#5F5A53]">Demo Status</p>
                <p className="font-semibold text-[#9B7D4E]">{lookupResult.status}</p>
              </div>
            </div>
          )}
        </div>

        {/* Confirmation Screen */}
        {submittedBooking ? (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-sm border border-[#B89A69] bg-white p-7 sm:p-10 text-center space-y-6"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <CheckCircle2 className="h-12 w-12 text-[#9B7D4E] mx-auto" strokeWidth={1.4} />
            </motion.div>
            <div>
              <p className="text-xs tracking-[0.14em] text-[#9B7D4E] font-medium mb-2">
                Demo Status: Request Received
              </p>
              <h2 className="font-editorial text-4xl text-[#191919]">Demo Booking Saved</h2>
              <p className="text-sm text-[#5F5A53] mt-2 max-w-lg mx-auto">
                Your simulated wedding booking request has been logged locally. No real confirmation email or reservation
                has been created.
              </p>
            </div>

            <div className="max-w-2xl mx-auto p-6 rounded-sm bg-[#F8F6F1] grid grid-cols-1 sm:grid-cols-2 gap-4 text-left text-sm">
              <div>
                <p className="text-xs text-[#5F5A53]">Demo Booking ID</p>
                <p className="font-editorial text-2xl text-[#191919] tabular-nums">{submittedBooking.id}</p>
              </div>
              <div>
                <p className="text-xs text-[#5F5A53]">Status</p>
                <p className="font-semibold text-[#9B7D4E]">{submittedBooking.status}</p>
              </div>
              <div>
                <p className="text-xs text-[#5F5A53]">Couple</p>
                <p className="text-[#191919] font-medium">
                  {submittedBooking.brideName} &amp; {submittedBooking.groomName}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5F5A53]">Selected Wedding Date</p>
                <p className="text-[#191919] tabular-nums">{formatReadableDate(submittedBooking.weddingDate)}</p>
              </div>
              <div>
                <p className="text-xs text-[#5F5A53]">Selected Package</p>
                <p className="text-[#191919] font-medium">{submittedBooking.selectedPackage}</p>
              </div>
              <div>
                <p className="text-xs text-[#5F5A53]">Estimated Demo Total</p>
                <p className="text-[#191919] font-semibold tabular-nums">
                  {formatINR(submittedBooking.estimatedAmount)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/admin"
                className="rounded-full bg-[#191919] px-7 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] transition-colors"
              >
                Open Demo Admin Dashboard
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSubmittedBooking(null);
                  setStep(0);
                  form.reset();
                }}
                className="rounded-full border border-[#191919] px-6 py-3 text-xs font-medium text-[#191919] hover:bg-[#EAE4DA] transition-colors"
              >
                Submit Another Demo Request
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="rounded-sm border border-[#EAE4DA] bg-white overflow-hidden">
            {/* Step Indicator */}
            <div className="px-5 sm:px-8 py-5 bg-[#F8F6F1] border-b border-[#EAE4DA]">
              <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
                {STEPS.map((title, idx) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => idx <= step && setStep(idx)}
                    className={cn(
                      'flex items-center gap-2 text-xs whitespace-nowrap shrink-0 transition-colors',
                      idx === step
                        ? 'text-[#191919] font-semibold'
                        : idx < step
                        ? 'text-[#9B7D4E] cursor-pointer'
                        : 'text-[#8A847B] cursor-default'
                    )}
                  >
                    <span
                      className={cn(
                        'h-6 w-6 rounded-full flex items-center justify-center text-[11px] tabular-nums border',
                        idx === step
                          ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                          : idx < step
                          ? 'bg-[#B89A69] text-[#191919] border-[#B89A69]'
                          : 'border-[#D9D3C9] bg-white'
                      )}
                    >
                      {idx < step ? <Check className="h-3 w-3" /> : idx + 1}
                    </span>
                    <span className="hidden sm:inline">{title}</span>
                  </button>
                ))}
              </div>
              <p className="sm:hidden text-xs font-medium text-[#191919] mt-2">
                Step {step + 1} of {STEPS.length}: {STEPS[step]}
              </p>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 sm:p-8 lg:p-10 space-y-6">
              {/* STEP 1 — Personal Details */}
              {step === 0 && (
                <div className="space-y-5">
                  <h2 className="font-editorial text-3xl text-[#191919]">Step 1 · Personal Details</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <input {...form.register('fullName')} placeholder="e.g. Rohan Mehta (Demo)" className={inputClass} />
                      {form.formState.errors.fullName && <p className={errorClass}>{form.formState.errors.fullName.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Email Address *</label>
                      <input type="email" {...form.register('email')} placeholder="demo@example.com" className={inputClass} />
                      {form.formState.errors.email && <p className={errorClass}>{form.formState.errors.email.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Mobile Number *</label>
                      <input {...form.register('phone')} placeholder="90000 00000 (Demo)" className={inputClass} />
                      {form.formState.errors.phone && <p className={errorClass}>{form.formState.errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>WhatsApp Number *</label>
                      <input {...form.register('whatsapp')} placeholder="90000 00000 (Demo)" className={inputClass} />
                      {form.formState.errors.whatsapp && <p className={errorClass}>{form.formState.errors.whatsapp.message}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>City *</label>
                      <input {...form.register('city')} placeholder="e.g. Mumbai" className={inputClass} />
                      {form.formState.errors.city && <p className={errorClass}>{form.formState.errors.city.message}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 — Wedding Details */}
              {step === 1 && (
                <div className="space-y-5">
                  <h2 className="font-editorial text-3xl text-[#191919]">Step 2 · Wedding Details</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Bride Name *</label>
                      <input {...form.register('brideName')} placeholder="e.g. Priya" className={inputClass} />
                      {form.formState.errors.brideName && <p className={errorClass}>{form.formState.errors.brideName.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Groom Name *</label>
                      <input {...form.register('groomName')} placeholder="e.g. Arjun" className={inputClass} />
                      {form.formState.errors.groomName && <p className={errorClass}>{form.formState.errors.groomName.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Wedding Date *</label>
                      <input type="date" {...form.register('weddingDate')} className={`${inputClass} tabular-nums`} />
                      {form.formState.errors.weddingDate && <p className={errorClass}>{form.formState.errors.weddingDate.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Alternative Date</label>
                      <input type="date" {...form.register('alternativeDate')} className={`${inputClass} tabular-nums`} />
                    </div>
                    <div>
                      <label className={labelClass}>Wedding Venue *</label>
                      <input {...form.register('weddingVenue')} placeholder="e.g. Heritage Courtyard (Demo)" className={inputClass} />
                      {form.formState.errors.weddingVenue && <p className={errorClass}>{form.formState.errors.weddingVenue.message}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Wedding City *</label>
                      <input {...form.register('weddingCity')} placeholder="e.g. Mumbai / Udaipur" className={inputClass} />
                      {form.formState.errors.weddingCity && <p className={errorClass}>{form.formState.errors.weddingCity.message}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Wedding Type *</label>
                      <select {...form.register('weddingType')} className={inputClass}>
                        <option value="Traditional & Candid">Traditional &amp; Candid</option>
                        <option value="Destination Wedding">Destination Wedding</option>
                        <option value="Intimate Wedding">Intimate Wedding</option>
                        <option value="Royal Palace Celebration">Royal Palace Celebration</option>
                        <option value="Court & Reception">Court &amp; Reception</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 — Services */}
              {step === 2 && (
                <div className="space-y-5">
                  <h2 className="font-editorial text-3xl text-[#191919]">Step 3 · Select Services</h2>
                  <p className="text-sm text-[#5F5A53]">Choose all photography and film coverage options you want included.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {SERVICE_OPTIONS.map((svc) => {
                      const active = values.services.includes(svc);
                      return (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => toggleService(svc)}
                          className={cn(
                            'p-4 rounded-sm border text-left text-sm flex items-center gap-3 transition-colors',
                            active
                              ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                              : 'bg-[#F8F6F1] text-[#191919] border-[#EAE4DA] hover:border-[#B89A69]'
                          )}
                        >
                          <span
                            className={cn(
                              'h-4 w-4 rounded-sm border flex items-center justify-center shrink-0',
                              active ? 'bg-[#B89A69] border-[#B89A69] text-[#191919]' : 'border-[#C6BEB2]'
                            )}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                          <span>{svc}</span>
                        </button>
                      );
                    })}
                  </div>
                  {form.formState.errors.services && <p className={errorClass}>{form.formState.errors.services.message}</p>}
                </div>
              )}

              {/* STEP 4 — Package Selection */}
              {step === 3 && (
                <div className="space-y-5">
                  <h2 className="font-editorial text-3xl text-[#191919]">Step 4 · Package Selection</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      ...packages.map((p) => ({ name: p.name, sub: `${formatINR(p.price)} · ${p.daysCovered} Day(s) · ${p.editedPhotos}` })),
                      { name: 'Custom Package', sub: 'Tailored events, days & heirloom deliverables' },
                    ].map((opt) => {
                      const active = values.selectedPackage === opt.name;
                      return (
                        <button
                          key={opt.name}
                          type="button"
                          onClick={() => form.setValue('selectedPackage', opt.name, { shouldValidate: true })}
                          className={cn(
                            'p-5 rounded-sm border text-left transition-colors',
                            active
                              ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                              : 'bg-[#F8F6F1] text-[#191919] border-[#EAE4DA] hover:border-[#B89A69]'
                          )}
                        >
                          <p className="font-editorial text-2xl">{opt.name}</p>
                          <p className={cn('text-xs mt-1 tabular-nums', active ? 'text-[#B89A69]' : 'text-[#5F5A53]')}>
                            {opt.sub}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 5 — Additional Information */}
              {step === 4 && (
                <div className="space-y-5">
                  <h2 className="font-editorial text-3xl text-[#191919]">Step 5 · Additional Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Expected Budget</label>
                      <select {...form.register('expectedBudget')} className={inputClass}>
                        <option value="₹50,000 – ₹80,000">₹50,000 – ₹80,000</option>
                        <option value="₹80,000 – ₹1,20,000">₹80,000 – ₹1,20,000</option>
                        <option value="₹1,00,000 – ₹1,50,000">₹1,00,000 – ₹1,50,000</option>
                        <option value="₹1,50,000 – ₹2,00,000">₹1,50,000 – ₹2,00,000</option>
                        <option value="₹2,00,000+">₹2,00,000+</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Number of Wedding Days</label>
                      <input
                        type="number"
                        min={1}
                        max={7}
                        {...form.register('weddingDays', { valueAsNumber: true })}
                        className={`${inputClass} tabular-nums`}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Additional Requirements</label>
                      <input
                        {...form.register('additionalRequirements')}
                        placeholder="e.g. Same-day edit teaser, parent duplicate albums, sunrise shoot"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Message / Story Notes</label>
                      <textarea
                        rows={4}
                        {...form.register('message')}
                        placeholder="Share a little about your celebration and what matters most to your families."
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 6 — Review & Submit */}
              {step === 5 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-editorial text-3xl text-[#191919]">Step 6 · Review &amp; Submit</h2>
                    <button
                      type="button"
                      onClick={() => setStep(0)}
                      className="text-xs font-medium text-[#9B7D4E] underline underline-offset-4"
                    >
                      Edit Details
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-sm bg-[#F8F6F1] text-sm">
                    <div>
                      <p className="text-xs text-[#5F5A53]">Contact</p>
                      <p className="font-medium text-[#191919]">{values.fullName}</p>
                      <p className="text-xs text-[#5F5A53]">{values.email} · {values.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5F5A53]">Couple &amp; Date</p>
                      <p className="font-medium text-[#191919]">{values.brideName} &amp; {values.groomName}</p>
                      <p className="text-xs text-[#5F5A53] tabular-nums">{formatReadableDate(values.weddingDate)} · {values.weddingVenue}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5F5A53]">Package &amp; Days</p>
                      <p className="font-medium text-[#191919]">{values.selectedPackage} · {values.weddingDays} Day(s)</p>
                      <p className="text-xs text-[#9B7D4E] tabular-nums">Estimated Demo Total: {formatINR(getEstimatedAmount())}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5F5A53]">Selected Services</p>
                      <p className="text-xs text-[#191919] leading-relaxed">{values.services.join(', ')}</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-[#5F5A53]">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input type="checkbox" {...form.register('termsAccepted')} className="mt-0.5 accent-[#191919]" />
                      <span>I understand this is a demonstration booking form with sample pricing and availability, and does not constitute a real contract.</span>
                    </label>
                    {form.formState.errors.termsAccepted && <p className={errorClass}>{form.formState.errors.termsAccepted.message}</p>}

                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input type="checkbox" {...form.register('privacyAccepted')} className="mt-0.5 accent-[#191919]" />
                      <span>I consent to storing this sample submission locally inside browser storage for the Demo Admin Dashboard preview.</span>
                    </label>
                    {form.formState.errors.privacyAccepted && <p className={errorClass}>{form.formState.errors.privacyAccepted.message}</p>}
                  </div>
                </div>
              )}

              {submitError && (
                <p className="text-xs text-[#B33A2C] bg-[#FDF0EE] border border-[#ECC5BF] rounded-sm px-4 py-2.5">
                  {submitError}
                </p>
              )}

              {/* Navigation Buttons */}
              <div className="pt-6 border-t border-[#EAE4DA] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0 || isSubmitting}
                  className="lux-btn inline-flex items-center gap-2 rounded-full border border-[#EAE4DA] px-5 py-2.5 text-xs font-medium text-[#191919] disabled:opacity-40 hover:border-[#191919]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>

                {step < STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="group lux-btn inline-flex items-center gap-2 rounded-full bg-[#191919] px-7 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919]"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group lux-btn inline-flex items-center gap-2 rounded-full bg-[#B89A69] px-8 py-3 text-xs font-semibold tracking-[0.06em] text-[#191919] hover:bg-[#191919] hover:text-[#F8F6F1] disabled:opacity-65"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Submitting…</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Booking Request</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </section>
    </div>
  );
}
