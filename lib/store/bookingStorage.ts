import type {
  AlbumTrackingRecord,
  BookingRequest,
  CalendarEntry,
  ContactInquiry,
  PackageItem,
  PortfolioItem,
  StudioSettings,
  TestimonialItem,
} from '../types';

export const STORAGE_KEY = 'lumora_wedding_demo_store_v1';

export interface DemoStoreSnapshot {
  bookings: BookingRequest[];
  calendar: CalendarEntry[];
  portfolio: PortfolioItem[];
  packages: PackageItem[];
  testimonials: TestimonialItem[];
  albumTracking: AlbumTrackingRecord[];
  inquiries: ContactInquiry[];
  settings: StudioSettings;
}

export function loadDemoStore(): Partial<DemoStoreSnapshot> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed as Partial<DemoStoreSnapshot>;
  } catch {
    return null;
  }
}

export function saveDemoStore(snapshot: DemoStoreSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export function clearDemoStore(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
