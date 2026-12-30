'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  ClipboardList,
  CalendarDays,
  Users,
  Package,
  Images,
  MessageSquareQuote,
  Truck,
  Settings,
  Lock,
  LogOut,
  Trash2,
  Plus,
  RotateCcw,
  Check,
  X,
} from 'lucide-react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';
import type {
  AvailabilityStatus,
  BookingRequest,
  BookingStatus,
  DeliveryStageStatus,
  PortfolioCategory,
} from '@/lib/types';
import { PORTFOLIO_CATEGORIES } from '@/lib/data/portfolio';
import { cn, formatINR, formatReadableDate, generateDemoId } from '@/lib/utils';

type AdminTab =
  | 'overview'
  | 'bookings'
  | 'calendar'
  | 'customers'
  | 'packages'
  | 'portfolio'
  | 'testimonials'
  | 'tracking'
  | 'settings';

const TABS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'bookings', label: 'Booking Requests', icon: ClipboardList },
  { id: 'calendar', label: 'Calendar Management', icon: CalendarDays },
  { id: 'customers', label: 'Customer Details', icon: Users },
  { id: 'packages', label: 'Packages Management', icon: Package },
  { id: 'portfolio', label: 'Portfolio Management', icon: Images },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'tracking', label: 'Album Tracking', icon: Truck },
  { id: 'settings', label: 'Website Settings', icon: Settings },
];

const DEMO_IMAGE_PRESETS = [
  { label: 'Palace Courtyard', url: '/images/hero_wedding_couple.jpg' },
  { label: 'Haldi Celebration', url: '/images/ceremony_haldi.jpg' },
  { label: 'Bridal Mehendi', url: '/images/ceremony_mehendi.jpg' },
  { label: 'Archway Bride', url: '/images/portrait_royal_bride.jpg' },
  { label: 'Evening Reception', url: '/images/ceremony_reception.jpg' },
  { label: 'Studio Portrait', url: '/images/founder_studio_portrait.jpg' },
];

export function AdminDashboard() {
  const {
    bookings,
    calendar,
    portfolio,
    packages,
    testimonials,
    albumTracking,
    inquiries,
    settings,
    adminAuthenticated,
    loginAdmin,
    logoutAdmin,
    updateBookingStatus,
    updateBooking,
    deleteBooking,
    setDateStatus,
    removeCalendarEntry,
    addPortfolioItem,
    updatePortfolioItem,
    deletePortfolioItem,
    updatePackage,
    addTestimonial,
    deleteTestimonial,
    upsertAlbumTracking,
    deleteAlbumTracking,
    toggleInquiryStatus,
    deleteInquiry,
    updateSettings,
    resetDemoData,
  } = useDemoStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loginEmail, setLoginEmail] = useState('admin@demo.example.com');
  const [loginPass, setLoginPass] = useState('demo1234');

  // Booking edit modal state
  const [editingBooking, setEditingBooking] = useState<BookingRequest | null>(null);

  // Calendar form state
  const [calDate, setCalDate] = useState('2027-02-18');
  const [calStatus, setCalStatus] = useState<AvailabilityStatus>('booked');
  const [calNote, setCalNote] = useState('');

  // Portfolio add form
  const [pfTitle, setPfTitle] = useState('');
  const [pfCouple, setPfCouple] = useState('');
  const [pfCategory, setPfCategory] = useState<PortfolioCategory>('Wedding Photography');
  const [pfLocation, setPfLocation] = useState('Mumbai Heritage Courtyard (Demo)');
  const [pfImage, setPfImage] = useState(DEMO_IMAGE_PRESETS[0].url);
  const [pfDesc, setPfDesc] = useState('');

  // Testimonial add form
  const [tsCouple, setTsCouple] = useState('');
  const [tsType, setTsType] = useState('Two-Day Wedding');
  const [tsCity, setTsCity] = useState('Mumbai (Sample)');
  const [tsQuote, setTsQuote] = useState('');

  // Tracking add form
  const [trId, setTrId] = useState('LUM-2027-003');
  const [trCouple, setTrCouple] = useState('');
  const [trPackage, setTrPackage] = useState('Signature Package');
  const [trDelivery, setTrDelivery] = useState('2027-04-15');

  // Dashboard Metrics
  const metrics = useMemo(() => {
    const pendingRequests = bookings.filter(
      (b) => b.status === 'Request Received' || b.status === 'Pending Review'
    ).length;
    const bookedDates = calendar.filter((c) => c.status === 'booked').length;
    const availableDates = calendar.filter((c) => c.status === 'available').length;
    const estRevenue = bookings
      .filter((b) => b.status !== 'Rejected')
      .reduce((sum, b) => sum + b.estimatedAmount, 0);
    return { total: bookings.length, pendingRequests, bookedDates, availableDates, estRevenue };
  }, [bookings, calendar]);

  // Clearly labeled non-secure DEMO login screen
  if (!adminAuthenticated) {
    return (
      <div className="min-h-[75vh] bg-[#F8F6F1] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-sm border border-[#EAE4DA] bg-white p-8 sm:p-10">
          <div className="flex items-center gap-2 text-xs text-[#9B7D4E] font-medium mb-3">
            <Lock className="h-4 w-4" />
            <span>Demo Admin Access · Not Real Security</span>
          </div>
          <h1 className="font-editorial text-4xl text-[#191919] mb-2">Studio Console</h1>
          <p className="text-sm text-[#5F5A53] leading-relaxed mb-6">
            This frontend-only login protects the sample dashboard view for demonstration purposes. It does not provide
            real production authentication.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              loginAdmin();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-[#191919] mb-1">Demo Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full rounded-sm border border-[#EAE4DA] bg-[#F8F6F1] px-4 py-2.5 text-sm focus:outline-none focus:border-[#B89A69]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#191919] mb-1">Demo Password</label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="w-full rounded-sm border border-[#EAE4DA] bg-[#F8F6F1] px-4 py-2.5 text-sm focus:outline-none focus:border-[#B89A69]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-[#191919] px-5 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] transition-colors"
            >
              Enter Demo Admin Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-sm border border-[#EAE4DA] bg-[#F8F6F1] px-3 py-2 text-sm text-[#191919] focus:outline-none focus:border-[#B89A69]';

  const statusBadgeColor = (status: BookingStatus) => {
    switch (status) {
      case 'Approved':
        return 'bg-[#EEF6F0] text-[#1D5B36] border-[#B9D8C3]';
      case 'Rejected':
        return 'bg-[#FDF0EE] text-[#8E2B20] border-[#ECC5BF]';
      case 'Pending Review':
        return 'bg-[#FEF6E8] text-[#8C5A12] border-[#EAD09D]';
      default:
        return 'bg-[#F8F6F1] text-[#191919] border-[#D9D3C9]';
    }
  };

  const handleAddPortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pfTitle.trim() || !pfCouple.trim()) return;
    addPortfolioItem({
      id: `pf-custom-${Date.now()}`,
      title: pfTitle.trim(),
      couple: pfCouple.trim(),
      category: pfCategory,
      location: pfLocation.trim() || 'Mumbai, Maharashtra, India (Demo)',
      date: 'January 2027',
      description: pfDesc.trim() || 'Sample portfolio entry added via Demo Admin Dashboard.',
      image: pfImage.trim() || DEMO_IMAGE_PRESETS[0].url,
      imageAlt: `${pfTitle.trim()} — ${pfCouple.trim()}`,
      aspect: 'landscape',
      featured: false,
      cameraSpec: '50mm · f/1.8 · Demo Entry',
    });
    setPfTitle('');
    setPfCouple('');
    setPfDesc('');
  };

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tsCouple.trim() || !tsQuote.trim()) return;
    const initials = tsCouple
      .split(/[\s&]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    addTestimonial({
      id: `test-${Date.now()}`,
      couple: tsCouple.trim(),
      initials: initials || 'LC',
      weddingType: tsType.trim(),
      city: tsCity.trim(),
      rating: 5,
      quote: tsQuote.trim(),
      date: 'January 2027',
    });
    setTsCouple('');
    setTsQuote('');
  };

  const handleAddTracking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trId.trim() || !trCouple.trim()) return;
    upsertAlbumTracking({
      trackingId: trId.trim().toUpperCase(),
      couple: trCouple.trim(),
      packageName: trPackage,
      weddingDate: '2027-02-08',
      expectedDelivery: trDelivery,
      currentStepIndex: 0,
      deliveryInstructions: 'Demo delivery record created inside Admin Dashboard.',
      stages: [
        { name: 'Photography Completed', description: 'All wedding ceremonies archived.', status: 'Completed', updatedAt: 'Today' },
        { name: 'Photo Selection', description: 'Waiting for couple shortlist.', status: 'In Progress' },
        { name: 'Editing & Color Grading', description: 'Pending shortlist.', status: 'Pending' },
        { name: 'Album Designing', description: 'Editorial spread design pending.', status: 'Pending' },
        { name: 'Customer Approval', description: 'Digital proof review pending.', status: 'Pending' },
        { name: 'Album Printing', description: 'Archival linen print pending.', status: 'Pending' },
        { name: 'Final Delivery', description: 'Insured dispatch pending.', status: 'Pending' },
      ],
    });
    setTrId(generateDemoId('LUM'));
    setTrCouple('');
  };

  const updateTrackingStage = (trackingId: string, stageIdx: number, newStatus: DeliveryStageStatus) => {
    const rec = albumTracking.find((r) => r.trackingId === trackingId);
    if (!rec) return;
    const stages = rec.stages.map((s, idx) =>
      idx === stageIdx ? { ...s, status: newStatus, updatedAt: newStatus === 'Pending' ? undefined : 'Updated (Demo)' } : s
    );
    upsertAlbumTracking({ ...rec, stages, currentStepIndex: stageIdx });
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      {/* Admin Top Header */}
      <div className="bg-[#191919] text-[#F8F6F1] border-b border-[#2A2A2A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-[#B89A69]">
              DEMO ADMIN DASHBOARD · LOCAL BROWSER STORAGE
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl">LUMORA Studio Management</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs text-[#F8F6F1] hover:border-[#B89A69] hover:text-[#B89A69] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Demo Data</span>
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B89A69] px-4 py-2 text-xs font-medium text-[#191919] hover:bg-[#F8F6F1] transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0" aria-label="Admin sections">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2.5 px-4 py-2.5 rounded-sm text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors text-left',
                    active
                      ? 'bg-[#191919] text-[#F8F6F1]'
                      : 'bg-white lg:bg-transparent text-[#5F5A53] border border-[#EAE4DA] lg:border-0 hover:bg-[#EAE4DA] hover:text-[#191919]'
                  )}
                >
                  <Icon className={cn('h-4 w-4 shrink-0', active ? 'text-[#B89A69]' : '')} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Panel */}
        <div className="lg:col-span-9 min-w-0 space-y-6">
          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { label: 'Total Demo Bookings', value: metrics.total },
                  { label: 'Pending Requests', value: metrics.pendingRequests },
                  { label: 'Available Dates', value: metrics.availableDates },
                  { label: 'Booked Dates', value: metrics.bookedDates },
                  { label: 'Estimated Revenue', value: formatINR(metrics.estRevenue) },
                ].map((kpi) => (
                  <div key={kpi.label} className="p-5 rounded-sm border border-[#EAE4DA] bg-white">
                    <p className="text-[11px] text-[#5F5A53] mb-1">{kpi.label}</p>
                    <p className="font-editorial text-2xl sm:text-3xl text-[#191919] tabular-nums">
                      {kpi.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-sm border border-[#EAE4DA] bg-white p-6">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h2 className="font-editorial text-2xl text-[#191919]">Recent Booking Requests</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('bookings')}
                    className="text-xs font-medium text-[#9B7D4E] underline underline-offset-4"
                  >
                    Manage All
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-[#EAE4DA] text-xs text-[#5F5A53]">
                        <th className="py-2.5 pr-4 font-medium">Booking ID</th>
                        <th className="py-2.5 pr-4 font-medium">Couple</th>
                        <th className="py-2.5 pr-4 font-medium">Date</th>
                        <th className="py-2.5 pr-4 font-medium">Package</th>
                        <th className="py-2.5 pr-4 font-medium">Estimate</th>
                        <th className="py-2.5 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAE4DA]">
                      {bookings.slice(0, 6).map((b) => (
                        <tr key={b.id}>
                          <td className="py-3 pr-4 tabular-nums font-medium text-xs">{b.id}</td>
                          <td className="py-3 pr-4">{b.brideName} &amp; {b.groomName}</td>
                          <td className="py-3 pr-4 tabular-nums text-xs text-[#5F5A53]">{formatReadableDate(b.weddingDate)}</td>
                          <td className="py-3 pr-4 text-xs">{b.selectedPackage}</td>
                          <td className="py-3 pr-4 tabular-nums text-xs font-medium">{formatINR(b.estimatedAmount)}</td>
                          <td className="py-3">
                            <span className={cn('px-2 py-0.5 text-[11px] rounded-sm border', statusBadgeColor(b.status))}>
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 2. BOOKING REQUESTS */}
          {activeTab === 'bookings' && (
            <div className="space-y-4">
              <h2 className="font-editorial text-3xl text-[#191919]">Booking Requests ({bookings.length})</h2>
              {bookings.length === 0 ? (
                <div className="p-10 text-center bg-white border border-[#EAE4DA] rounded-sm text-sm text-[#5F5A53]">
                  No demo booking requests yet. Submit one from the Booking Form.
                </div>
              ) : (
                bookings.map((b) => (
                  <div key={b.id} className="rounded-sm border border-[#EAE4DA] bg-white p-6 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#5F5A53] tabular-nums">
                          {b.id} · {formatReadableDate(b.weddingDate)} · {b.weddingCity}
                        </p>
                        <h3 className="font-editorial text-2xl text-[#191919] mt-0.5">
                          {b.brideName} &amp; {b.groomName}
                        </h3>
                        <p className="text-xs text-[#5F5A53]">
                          Contact: {b.fullName} · {b.email} · {b.phone}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-editorial text-2xl tabular-nums text-[#191919]">
                          {formatINR(b.estimatedAmount)}
                        </p>
                        <p className="text-xs text-[#5F5A53]">{b.selectedPackage} · {b.weddingDays} Day(s)</p>
                      </div>
                    </div>

                    <p className="text-xs text-[#5F5A53]">
                      <strong className="text-[#191919]">Services:</strong> {b.services.join(', ')}
                    </p>
                    {b.message && <p className="text-xs text-[#5F5A53] italic">&ldquo;{b.message}&rdquo;</p>}

                    <div className="pt-4 border-t border-[#EAE4DA] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {(['Request Received', 'Pending Review', 'Approved', 'Rejected'] as BookingStatus[]).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => updateBookingStatus(b.id, st)}
                            className={cn(
                              'px-3 py-1.5 rounded-full text-[11px] font-medium border transition-colors',
                              b.status === st
                                ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                                : 'bg-white text-[#5F5A53] border-[#EAE4DA] hover:border-[#191919]'
                            )}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingBooking(b)}
                          className="px-3 py-1.5 rounded-full border border-[#EAE4DA] text-xs hover:border-[#191919]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteBooking(b.id)}
                          aria-label={`Delete ${b.id}`}
                          className="h-8 w-8 rounded-full border border-[#ECC5BF] text-[#8E2B20] flex items-center justify-center hover:bg-[#FDF0EE]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Edit Booking Modal */}
              {editingBooking && (
                <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                  <div className="w-full max-w-lg rounded-sm bg-white p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-editorial text-2xl">Edit {editingBooking.id}</h3>
                      <button type="button" onClick={() => setEditingBooking(null)}>
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <label className="text-xs text-[#5F5A53]">Bride</label>
                        <input
                          value={editingBooking.brideName}
                          onChange={(e) => setEditingBooking({ ...editingBooking, brideName: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-[#5F5A53]">Groom</label>
                        <input
                          value={editingBooking.groomName}
                          onChange={(e) => setEditingBooking({ ...editingBooking, groomName: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-[#5F5A53]">Wedding Date</label>
                        <input
                          type="date"
                          value={editingBooking.weddingDate}
                          onChange={(e) => setEditingBooking({ ...editingBooking, weddingDate: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-[#5F5A53]">Estimate (INR)</label>
                        <input
                          type="number"
                          value={editingBooking.estimatedAmount}
                          onChange={(e) => setEditingBooking({ ...editingBooking, estimatedAmount: Number(e.target.value) })}
                          className={inputClass}
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs text-[#5F5A53]">Admin Note</label>
                        <input
                          value={editingBooking.adminNotes || ''}
                          onChange={(e) => setEditingBooking({ ...editingBooking, adminNotes: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingBooking(null)}
                        className="px-4 py-2 rounded-full border border-[#EAE4DA] text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateBooking(editingBooking.id, editingBooking);
                          setEditingBooking(null);
                        }}
                        className="px-5 py-2 rounded-full bg-[#191919] text-[#F8F6F1] text-xs font-medium"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. CALENDAR MANAGEMENT */}
          {activeTab === 'calendar' && (
            <div className="space-y-6">
              <div className="rounded-sm border border-[#EAE4DA] bg-white p-6">
                <h2 className="font-editorial text-2xl text-[#191919] mb-4">Update Date Status</h2>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                  <div>
                    <label className="block text-xs text-[#5F5A53] mb-1">Date</label>
                    <input type="date" value={calDate} onChange={(e) => setCalDate(e.target.value)} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-xs text-[#5F5A53] mb-1">Status</label>
                    <select value={calStatus} onChange={(e) => setCalStatus(e.target.value as AvailabilityStatus)} className={inputClass}>
                      <option value="available">Available</option>
                      <option value="booked">Booked</option>
                      <option value="pending">Pending / Hold</option>
                      <option value="unavailable">Unavailable</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#5F5A53] mb-1">Note</label>
                    <input value={calNote} onChange={(e) => setCalNote(e.target.value)} placeholder="Optional note" className={inputClass} />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDateStatus(calDate, calStatus, calNote || `Marked ${calStatus} via Admin`);
                      setCalNote('');
                    }}
                    className="rounded-full bg-[#191919] px-5 py-2.5 text-xs font-medium text-[#F8F6F1] hover:bg-[#B89A69] hover:text-[#191919] transition-colors"
                  >
                    Save Date
                  </button>
                </div>
              </div>

              <div className="rounded-sm border border-[#EAE4DA] bg-white p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-editorial text-2xl">Scheduled Date Entries ({calendar.length})</h3>
                  <Link href="/availability" className="text-xs text-[#9B7D4E] underline underline-offset-4">
                    View Live Calendar
                  </Link>
                </div>
                <div className="divide-y divide-[#EAE4DA] text-sm">
                  {[...calendar]
                    .sort((a, b) => a.date.localeCompare(b.date))
                    .map((entry) => (
                      <div key={entry.date} className="py-3 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="font-medium tabular-nums mr-3">{formatReadableDate(entry.date)}</span>
                          <span className="text-xs uppercase tracking-wider text-[#9B7D4E]">{entry.status}</span>
                          {entry.note && <p className="text-xs text-[#5F5A53]">{entry.note}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCalendarEntry(entry.date)}
                          className="text-xs text-[#8E2B20] hover:underline"
                        >
                          Clear
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. CUSTOMER DETAILS */}
          {activeTab === 'customers' && (
            <div className="space-y-6">
              <div className="rounded-sm border border-[#EAE4DA] bg-white p-6">
                <h2 className="font-editorial text-2xl mb-4">Demo Customers (From Bookings)</h2>
                <div className="divide-y divide-[#EAE4DA] text-sm">
                  {bookings.map((b) => (
                    <div key={b.id} className="py-3 flex flex-wrap justify-between gap-2">
                      <div>
                        <p className="font-medium text-[#191919]">{b.fullName} — {b.brideName} &amp; {b.groomName}</p>
                        <p className="text-xs text-[#5F5A53]">{b.email} · {b.phone} · {b.city}</p>
                      </div>
                      <p className="text-xs text-[#9B7D4E] tabular-nums">{formatReadableDate(b.weddingDate)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-sm border border-[#EAE4DA] bg-white p-6">
                <h2 className="font-editorial text-2xl mb-4">Contact Form Inquiries ({inquiries.length})</h2>
                <div className="divide-y divide-[#EAE4DA] text-sm">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="py-4 flex flex-wrap items-start justify-between gap-4">
                      <div className="max-w-xl">
                        <p className="font-medium text-[#191919]">{inq.name} · {inq.subject}</p>
                        <p className="text-xs text-[#5F5A53]">{inq.email} · {inq.phone} · Event: {inq.eventDate}</p>
                        <p className="text-xs text-[#5F5A53] mt-1">{inq.message}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleInquiryStatus(inq.id)}
                          className="px-3 py-1 rounded-full border border-[#EAE4DA] text-xs"
                        >
                          {inq.status}
                        </button>
                        <button type="button" onClick={() => deleteInquiry(inq.id)} className="text-[#8E2B20] p-1">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 5. PACKAGES MANAGEMENT */}
          {activeTab === 'packages' && (
            <div className="space-y-6">
              {packages.map((pkg) => (
                <div key={pkg.id} className="rounded-sm border border-[#EAE4DA] bg-white p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-[#5F5A53] block mb-1">Package Name</label>
                      <input
                        value={pkg.name}
                        onChange={(e) => updatePackage(pkg.id, { name: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#5F5A53] block mb-1">Illustrative Price (INR)</label>
                      <input
                        type="number"
                        value={pkg.price}
                        onChange={(e) => updatePackage(pkg.id, { price: Number(e.target.value) })}
                        className={`${inputClass} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#5F5A53] block mb-1">Album Spec</label>
                      <input
                        value={pkg.albumSpec}
                        onChange={(e) => updatePackage(pkg.id, { albumSpec: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-[#5F5A53] block mb-1">Inclusions (one per line)</label>
                    <textarea
                      rows={4}
                      value={pkg.features.join('\n')}
                      onChange={(e) =>
                        updatePackage(pkg.id, {
                          features: e.target.value
                            .split('\n')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 6. PORTFOLIO MANAGEMENT */}
          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              <form onSubmit={handleAddPortfolio} className="rounded-sm border border-[#EAE4DA] bg-white p-6 space-y-4">
                <h2 className="font-editorial text-2xl">Add Portfolio Entry</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input required value={pfTitle} onChange={(e) => setPfTitle(e.target.value)} placeholder="Project Title" className={inputClass} />
                  <input required value={pfCouple} onChange={(e) => setPfCouple(e.target.value)} placeholder="Couple Name" className={inputClass} />
                  <select value={pfCategory} onChange={(e) => setPfCategory(e.target.value as PortfolioCategory)} className={inputClass}>
                    {PORTFOLIO_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <input value={pfLocation} onChange={(e) => setPfLocation(e.target.value)} placeholder="Location" className={inputClass} />
                  <select value={pfImage} onChange={(e) => setPfImage(e.target.value)} className={inputClass}>
                    {DEMO_IMAGE_PRESETS.map((p) => (
                      <option key={p.url} value={p.url}>Preset: {p.label}</option>
                    ))}
                  </select>
                  <input value={pfDesc} onChange={(e) => setPfDesc(e.target.value)} placeholder="Short description" className={inputClass} />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#191919] px-5 py-2.5 text-xs font-medium text-[#F8F6F1]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Entry</span>
                </button>
              </form>

              <div className="rounded-sm border border-[#EAE4DA] bg-white p-6">
                <h3 className="font-editorial text-2xl mb-4">Current Portfolio ({portfolio.length})</h3>
                <div className="divide-y divide-[#EAE4DA] text-sm">
                  {portfolio.slice(0, 12).map((item) => (
                    <div key={item.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-medium text-[#191919] truncate">{item.title} · {item.couple}</p>
                        <p className="text-xs text-[#5F5A53]">{item.category} · {item.location}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updatePortfolioItem(item.id, { featured: !item.featured })}
                          className={cn(
                            'px-3 py-1 rounded-full text-[11px] border',
                            item.featured ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]' : 'border-[#EAE4DA] text-[#5F5A53]'
                          )}
                        >
                          {item.featured ? 'Featured' : 'Feature'}
                        </button>
                        <button
                          type="button"
                          onClick={() => deletePortfolioItem(item.id)}
                          className="text-[#8E2B20] p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 7. TESTIMONIALS */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              <form onSubmit={handleAddTestimonial} className="rounded-sm border border-[#EAE4DA] bg-white p-6 space-y-4">
                <h2 className="font-editorial text-2xl">Add Sample Fictional Testimonial</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input required value={tsCouple} onChange={(e) => setTsCouple(e.target.value)} placeholder="Couple Name" className={inputClass} />
                  <input value={tsType} onChange={(e) => setTsType(e.target.value)} placeholder="Wedding Type" className={inputClass} />
                  <input value={tsCity} onChange={(e) => setTsCity(e.target.value)} placeholder="City (Sample)" className={inputClass} />
                </div>
                <textarea required rows={3} value={tsQuote} onChange={(e) => setTsQuote(e.target.value)} placeholder="Sample fictional quote..." className={inputClass} />
                <button type="submit" className="rounded-full bg-[#191919] px-5 py-2.5 text-xs font-medium text-[#F8F6F1]">
                  Add Sample Testimonial
                </button>
              </form>

              <div className="space-y-3">
                {testimonials.map((t) => (
                  <div key={t.id} className="p-5 rounded-sm border border-[#EAE4DA] bg-white flex justify-between gap-4">
                    <div>
                      <p className="font-medium text-sm">{t.couple} · <span className="text-[#5F5A53] font-normal">{t.weddingType}</span></p>
                      <p className="text-sm text-[#5F5A53] italic mt-1">&ldquo;{t.quote}&rdquo;</p>
                    </div>
                    <button type="button" onClick={() => deleteTestimonial(t.id)} className="text-[#8E2B20] shrink-0">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. ALBUM TRACKING */}
          {activeTab === 'tracking' && (
            <div className="space-y-6">
              <form onSubmit={handleAddTracking} className="rounded-sm border border-[#EAE4DA] bg-white p-6 space-y-4">
                <h2 className="font-editorial text-2xl">Add Tracking Record</h2>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <input required value={trId} onChange={(e) => setTrId(e.target.value)} placeholder="LUM-2027-003" className={inputClass} />
                  <input required value={trCouple} onChange={(e) => setTrCouple(e.target.value)} placeholder="Couple Name" className={inputClass} />
                  <input value={trPackage} onChange={(e) => setTrPackage(e.target.value)} placeholder="Package" className={inputClass} />
                  <input type="date" value={trDelivery} onChange={(e) => setTrDelivery(e.target.value)} className={inputClass} />
                </div>
                <button type="submit" className="rounded-full bg-[#191919] px-5 py-2.5 text-xs font-medium text-[#F8F6F1]">
                  Create Tracking ID
                </button>
              </form>

              {albumTracking.map((rec) => (
                <div key={rec.trackingId} className="rounded-sm border border-[#EAE4DA] bg-white p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-editorial text-2xl tabular-nums">{rec.trackingId} — {rec.couple}</p>
                      <p className="text-xs text-[#5F5A53]">{rec.packageName} · Expected: {formatReadableDate(rec.expectedDelivery)}</p>
                    </div>
                    <button type="button" onClick={() => deleteAlbumTracking(rec.trackingId)} className="text-xs text-[#8E2B20] hover:underline">
                      Delete
                    </button>
                  </div>
                  <div className="divide-y divide-[#EAE4DA] text-xs">
                    {rec.stages.map((st, idx) => (
                      <div key={st.name} className="py-2 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-medium">{idx + 1}. {st.name}</span>
                        <div className="flex gap-1.5">
                          {(['Completed', 'In Progress', 'Pending'] as DeliveryStageStatus[]).map((ds) => (
                            <button
                              key={ds}
                              type="button"
                              onClick={() => updateTrackingStage(rec.trackingId, idx, ds)}
                              className={cn(
                                'px-2.5 py-1 rounded-full border transition-colors',
                                st.status === ds
                                  ? 'bg-[#191919] text-[#F8F6F1] border-[#191919]'
                                  : 'border-[#EAE4DA] text-[#5F5A53]'
                              )}
                            >
                              {ds}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 9. WEBSITE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="rounded-sm border border-[#EAE4DA] bg-white p-6 sm:p-8 space-y-5">
              <h2 className="font-editorial text-3xl">Website Settings (Demo)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[#5F5A53] block mb-1">Brand Name</label>
                  <input value={settings.brandName} onChange={(e) => updateSettings({ brandName: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="text-xs text-[#5F5A53] block mb-1">Tagline</label>
                  <input value={settings.tagline} onChange={(e) => updateSettings({ tagline: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="text-xs text-[#5F5A53] block mb-1">Advance Percentage (%)</label>
                  <input
                    type="number"
                    min={10}
                    max={80}
                    value={settings.advancePercentage}
                    onChange={(e) => updateSettings({ advancePercentage: Number(e.target.value) })}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
                <div>
                  <label className="text-xs text-[#5F5A53] block mb-1">Demo Email</label>
                  <input value={settings.emailPlaceholder} onChange={(e) => updateSettings({ emailPlaceholder: e.target.value })} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-[#5F5A53] block mb-1">Demo Address Placeholder</label>
                  <input value={settings.addressPlaceholder} onChange={(e) => updateSettings({ addressPlaceholder: e.target.value })} className={inputClass} />
                </div>
              </div>
              <p className="text-xs text-[#5F5A53] flex items-center gap-1.5 pt-2">
                <Check className="h-4 w-4 text-[#2E6B47]" />
                All changes persist immediately in your browser&apos;s localStorage.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
