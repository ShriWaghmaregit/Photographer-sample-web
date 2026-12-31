'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  AlbumTrackingRecord,
  AvailabilityStatus,
  BookingRequest,
  BookingStatus,
  CalendarEntry,
  ContactInquiry,
  PackageItem,
  PortfolioItem,
  StudioSettings,
  TestimonialItem,
} from '../types';
import { INITIAL_PORTFOLIO } from '../data/portfolio';
import { INITIAL_PACKAGES } from '../data/packages';
import { INITIAL_TESTIMONIALS } from '../data/testimonials';
import {
  DEFAULT_SETTINGS,
  INITIAL_ALBUM_TRACKING,
  INITIAL_BOOKINGS,
  INITIAL_CALENDAR,
  INITIAL_INQUIRIES,
} from '../data/demoData';
import { clearDemoStore, loadDemoStore, saveDemoStore } from './bookingStorage';

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'neutral' | 'success' | 'warning';
}

interface DemoStoreContextValue {
  hydrated: boolean;
  bookings: BookingRequest[];
  calendar: CalendarEntry[];
  portfolio: PortfolioItem[];
  packages: PackageItem[];
  testimonials: TestimonialItem[];
  albumTracking: AlbumTrackingRecord[];
  inquiries: ContactInquiry[];
  settings: StudioSettings;
  adminAuthenticated: boolean;
  toasts: ToastItem[];
  pushToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
  // Admin auth (clearly demo-only frontend gate)
  loginAdmin: () => void;
  logoutAdmin: () => void;
  // Booking actions
  addBooking: (booking: BookingRequest) => void;
  updateBookingStatus: (id: string, status: BookingStatus, adminNotes?: string) => void;
  updateBooking: (id: string, patch: Partial<BookingRequest>) => void;
  deleteBooking: (id: string) => void;
  // Calendar actions
  setDateStatus: (date: string, status: AvailabilityStatus, note?: string) => void;
  removeCalendarEntry: (date: string) => void;
  // Portfolio actions
  addPortfolioItem: (item: PortfolioItem) => void;
  updatePortfolioItem: (id: string, patch: Partial<PortfolioItem>) => void;
  deletePortfolioItem: (id: string) => void;
  // Package actions
  updatePackage: (id: string, patch: Partial<PackageItem>) => void;
  // Testimonial actions
  addTestimonial: (item: TestimonialItem) => void;
  deleteTestimonial: (id: string) => void;
  // Album Tracking actions
  upsertAlbumTracking: (record: AlbumTrackingRecord) => void;
  deleteAlbumTracking: (trackingId: string) => void;
  // Inquiries
  addInquiry: (inquiry: ContactInquiry) => void;
  toggleInquiryStatus: (id: string) => void;
  deleteInquiry: (id: string) => void;
  // Settings
  updateSettings: (patch: Partial<StudioSettings>) => void;
  // Reset
  resetDemoData: () => void;
}

const DemoStoreContext = createContext<DemoStoreContextValue | null>(null);

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [bookings, setBookings] = useState<BookingRequest[]>(INITIAL_BOOKINGS);
  const [calendar, setCalendar] = useState<CalendarEntry[]>(INITIAL_CALENDAR);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(INITIAL_PORTFOLIO);
  const [packages, setPackages] = useState<PackageItem[]>(INITIAL_PACKAGES);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(INITIAL_TESTIMONIALS);
  const [albumTracking, setAlbumTracking] = useState<AlbumTrackingRecord[]>(INITIAL_ALBUM_TRACKING);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(INITIAL_INQUIRIES);
  const [settings, setSettings] = useState<StudioSettings>(DEFAULT_SETTINGS);
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const saved = loadDemoStore();
      if (saved) {
        if (Array.isArray(saved.bookings)) setBookings(saved.bookings);
        if (Array.isArray(saved.calendar)) setCalendar(saved.calendar);
        if (Array.isArray(saved.portfolio) && saved.portfolio.length > 0) {
          const freshPf06 = INITIAL_PORTFOLIO.find((item) => item.id === 'pf-06');
          const patchedPortfolio = saved.portfolio.map((item) => {
            if (
              freshPf06 &&
              item.id === 'pf-06' &&
              item.image === '/images/portrait_royal_bride.jpg'
            ) {
              return freshPf06;
            }
            return item;
          });
          setPortfolio(patchedPortfolio);
        }
        if (Array.isArray(saved.packages) && saved.packages.length > 0) setPackages(saved.packages);
        if (Array.isArray(saved.testimonials) && saved.testimonials.length > 0) setTestimonials(saved.testimonials);
        if (Array.isArray(saved.albumTracking) && saved.albumTracking.length > 0) setAlbumTracking(saved.albumTracking);
        if (Array.isArray(saved.inquiries)) setInquiries(saved.inquiries);
        if (saved.settings) {
          const mergedSettings = { ...DEFAULT_SETTINGS, ...saved.settings };
          if (/indore/i.test(mergedSettings.city)) {
            mergedSettings.city = DEFAULT_SETTINGS.city;
          }
          if (/indore|suite 402|vijay nagar|heritage courtyard avenue/i.test(mergedSettings.addressPlaceholder)) {
            mergedSettings.addressPlaceholder = DEFAULT_SETTINGS.addressPlaceholder;
          }
          setSettings(mergedSettings);
        }
      }
      try {
        const auth = window.sessionStorage.getItem('lumora_demo_admin');
        if (auth === 'true') setAdminAuthenticated(true);
      } catch {
        // Ignore
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveDemoStore({
      bookings,
      calendar,
      portfolio,
      packages,
      testimonials,
      albumTracking,
      inquiries,
      settings,
    });
  }, [hydrated, bookings, calendar, portfolio, packages, testimonials, albumTracking, inquiries, settings]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((message: string, tone: ToastItem['tone'] = 'neutral') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const loginAdmin = useCallback(() => {
    setAdminAuthenticated(true);
    try {
      window.sessionStorage.setItem('lumora_demo_admin', 'true');
    } catch {
      // Ignore
    }
    pushToast('Signed in to Demo Admin Dashboard.', 'success');
  }, [pushToast]);

  const logoutAdmin = useCallback(() => {
    setAdminAuthenticated(false);
    try {
      window.sessionStorage.removeItem('lumora_demo_admin');
    } catch {
      // Ignore
    }
    pushToast('Signed out of Demo Admin Dashboard.');
  }, [pushToast]);

  const addBooking = useCallback(
    (booking: BookingRequest) => {
      setBookings((prev) => [booking, ...prev]);
      // Reflect pending status on calendar if date wasn't already booked
      setCalendar((prev) => {
        const existing = prev.find((c) => c.date === booking.weddingDate);
        if (existing?.status === 'booked') return prev;
        if (existing) {
          return prev.map((c) =>
            c.date === booking.weddingDate
              ? { ...c, status: 'pending', note: `Demo request ${booking.id}` }
              : c
          );
        }
        return [...prev, { date: booking.weddingDate, status: 'pending', note: `Demo request ${booking.id}` }];
      });
    },
    []
  );

  const updateBookingStatus = useCallback(
    (id: string, status: BookingStatus, adminNotes?: string) => {
      setBookings((prev) => {
        const target = prev.find((b) => b.id === id);
        if (target && status === 'Approved') {
          setCalendar((cal) => {
            const exists = cal.find((c) => c.date === target.weddingDate);
            if (exists) {
              return cal.map((c) =>
                c.date === target.weddingDate
                  ? { ...c, status: 'booked', note: `Approved demo booking (${target.brideName} & ${target.groomName})` }
                  : c
              );
            }
            return [
              ...cal,
              {
                date: target.weddingDate,
                status: 'booked',
                note: `Approved demo booking (${target.brideName} & ${target.groomName})`,
              },
            ];
          });
        }
        return prev.map((b) =>
          b.id === id ? { ...b, status, adminNotes: adminNotes !== undefined ? adminNotes : b.adminNotes } : b
        );
      });
      pushToast(`Booking ${id} updated to ${status}.`, 'success');
    },
    [pushToast]
  );

  const updateBooking = useCallback(
    (id: string, patch: Partial<BookingRequest>) => {
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
      pushToast(`Booking ${id} details saved.`, 'success');
    },
    [pushToast]
  );

  const deleteBooking = useCallback(
    (id: string) => {
      setBookings((prev) => prev.filter((b) => b.id !== id));
      pushToast(`Demo booking ${id} removed.`);
    },
    [pushToast]
  );

  const setDateStatus = useCallback(
    (date: string, status: AvailabilityStatus, note?: string) => {
      setCalendar((prev) => {
        const exists = prev.find((c) => c.date === date);
        if (exists) {
          return prev.map((c) => (c.date === date ? { ...c, status, note: note ?? c.note } : c));
        }
        return [...prev, { date, status, note }];
      });
      pushToast(`Date ${date} marked as ${status}.`, 'success');
    },
    [pushToast]
  );

  const removeCalendarEntry = useCallback(
    (date: string) => {
      setCalendar((prev) => prev.filter((c) => c.date !== date));
      pushToast(`Custom status cleared for ${date}.`);
    },
    [pushToast]
  );

  const addPortfolioItem = useCallback(
    (item: PortfolioItem) => {
      setPortfolio((prev) => [item, ...prev]);
      pushToast(`Added "${item.title}" to portfolio.`, 'success');
    },
    [pushToast]
  );

  const updatePortfolioItem = useCallback(
    (id: string, patch: Partial<PortfolioItem>) => {
      setPortfolio((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
      pushToast('Portfolio entry updated.', 'success');
    },
    [pushToast]
  );

  const deletePortfolioItem = useCallback(
    (id: string) => {
      setPortfolio((prev) => prev.filter((p) => p.id !== id));
      pushToast('Portfolio entry removed.');
    },
    [pushToast]
  );

  const updatePackage = useCallback(
    (id: string, patch: Partial<PackageItem>) => {
      setPackages((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
      pushToast('Package details updated.', 'success');
    },
    [pushToast]
  );

  const addTestimonial = useCallback(
    (item: TestimonialItem) => {
      setTestimonials((prev) => [item, ...prev]);
      pushToast(`Added sample testimonial for ${item.couple}.`, 'success');
    },
    [pushToast]
  );

  const deleteTestimonial = useCallback(
    (id: string) => {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      pushToast('Sample testimonial removed.');
    },
    [pushToast]
  );

  const upsertAlbumTracking = useCallback(
    (record: AlbumTrackingRecord) => {
      setAlbumTracking((prev) => {
        const idx = prev.findIndex((r) => r.trackingId.toUpperCase() === record.trackingId.toUpperCase());
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = record;
          return next;
        }
        return [record, ...prev];
      });
      pushToast(`Tracking record ${record.trackingId} saved.`, 'success');
    },
    [pushToast]
  );

  const deleteAlbumTracking = useCallback(
    (trackingId: string) => {
      setAlbumTracking((prev) => prev.filter((r) => r.trackingId !== trackingId));
      pushToast(`Tracking record ${trackingId} deleted.`);
    },
    [pushToast]
  );

  const addInquiry = useCallback(
    (inquiry: ContactInquiry) => {
      setInquiries((prev) => [inquiry, ...prev]);
      pushToast('Demo inquiry received and logged in Admin.', 'success');
    },
    [pushToast]
  );

  const toggleInquiryStatus = useCallback(
    (id: string) => {
      setInquiries((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: i.status === 'New' ? 'Reviewed' : 'New' } : i))
      );
      pushToast('Inquiry status updated.');
    },
    [pushToast]
  );

  const deleteInquiry = useCallback(
    (id: string) => {
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      pushToast('Inquiry removed.');
    },
    [pushToast]
  );

  const updateSettings = useCallback(
    (patch: Partial<StudioSettings>) => {
      setSettings((prev) => ({ ...prev, ...patch }));
      pushToast('Demo studio settings updated.', 'success');
    },
    [pushToast]
  );

  const resetDemoData = useCallback(() => {
    clearDemoStore();
    setBookings(INITIAL_BOOKINGS);
    setCalendar(INITIAL_CALENDAR);
    setPortfolio(INITIAL_PORTFOLIO);
    setPackages(INITIAL_PACKAGES);
    setTestimonials(INITIAL_TESTIMONIALS);
    setAlbumTracking(INITIAL_ALBUM_TRACKING);
    setInquiries(INITIAL_INQUIRIES);
    setSettings(DEFAULT_SETTINGS);
    pushToast('Demo data restored to original sample state.', 'success');
  }, [pushToast]);

  return (
    <DemoStoreContext.Provider
      value={{
        hydrated,
        bookings,
        calendar,
        portfolio,
        packages,
        testimonials,
        albumTracking,
        inquiries,
        settings,
        adminAuthenticated,
        toasts,
        pushToast,
        dismissToast,
        loginAdmin,
        logoutAdmin,
        addBooking,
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
        addInquiry,
        toggleInquiryStatus,
        deleteInquiry,
        updateSettings,
        resetDemoData,
      }}
    >
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useDemoStore() {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) throw new Error('useDemoStore must be used inside DemoStoreProvider');
  return ctx;
}
