export type PortfolioCategory =
  | 'Wedding Photography'
  | 'Pre-Wedding Photography'
  | 'Haldi Ceremony'
  | 'Mehendi Ceremony'
  | 'Engagement'
  | 'Reception'
  | 'Candid Photography'
  | 'Cinematic Films';

export type ImageTone = 'warm' | 'mono' | 'editorial' | 'golden' | 'natural' | 'twilight';

export interface PortfolioItem {
  id: string;
  title: string;
  couple: string;
  category: PortfolioCategory;
  location: string;
  date: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  tone?: ImageTone;
  aspect: 'portrait' | 'landscape' | 'square';
  featured?: boolean;
  cameraSpec: string;
  filmDuration?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  tone?: ImageTone;
  startingPrice: number;
  features: string[];
  included: string[];
}

export interface PackageItem {
  id: 'essential' | 'signature' | 'luxe' | string;
  code: string;
  name: string;
  tagline: string;
  price: number;
  popular?: boolean;
  daysCovered: number;
  editedPhotos: string;
  albumSpec: string;
  features: string[];
}

export interface AddonItem {
  id: string;
  name: string;
  price: number;
  description: string;
}

export type AvailabilityStatus = 'available' | 'booked' | 'pending' | 'unavailable';

export interface CalendarEntry {
  date: string; // YYYY-MM-DD
  status: AvailabilityStatus;
  note?: string;
}

export type BookingStatus = 'Request Received' | 'Pending Review' | 'Approved' | 'Rejected';

export interface BookingRequest {
  id: string;
  createdAt: string;
  status: BookingStatus;
  // Step 1
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  city: string;
  // Step 2
  brideName: string;
  groomName: string;
  weddingDate: string;
  alternativeDate: string;
  weddingVenue: string;
  weddingCity: string;
  weddingType: string;
  // Step 3
  services: string[];
  // Step 4
  selectedPackage: string;
  // Step 5
  expectedBudget: string;
  weddingDays: number;
  additionalRequirements: string;
  message: string;
  // Calculated
  estimatedAmount: number;
  adminNotes?: string;
}

export interface TestimonialItem {
  id: string;
  couple: string;
  initials: string;
  weddingType: string;
  city: string;
  rating: number;
  quote: string;
  date: string;
}

export type DeliveryStageStatus = 'Completed' | 'In Progress' | 'Pending';

export interface TrackingStage {
  name: string;
  description: string;
  status: DeliveryStageStatus;
  updatedAt?: string;
}

export interface AlbumTrackingRecord {
  trackingId: string;
  couple: string;
  packageName: string;
  weddingDate: string;
  expectedDelivery: string;
  currentStepIndex: number;
  deliveryInstructions: string;
  stages: TrackingStage[];
}

export interface ContactInquiry {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  subject: string;
  message: string;
  status: 'New' | 'Reviewed';
}

export interface StudioSettings {
  brandName: string;
  tagline: string;
  founder: string;
  city: string;
  addressPlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  businessHours: string;
  advancePercentage: number;
  demoBannerText: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  initials: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Booking' | 'Pricing' | 'Delivery' | 'Coverage';
}

export interface EstimateInput {
  events: string[];
  photographyTypes: string[];
  durationDays: number;
  packageId: 'essential' | 'signature' | 'luxe';
  addons: string[];
}

export interface EstimateBreakdown {
  basePackageName: string;
  basePackagePrice: number;
  includedDays: number;
  extraDays: number;
  extraDaysCost: number;
  eventsCost: number;
  eventDetails: { label: string; cost: number }[];
  photographyTypesCost: number;
  photographyTypeDetails: { label: string; cost: number }[];
  addonsCost: number;
  addonDetails: { label: string; cost: number }[];
  total: number;
  advanceAmount: number;
  remainingAmount: number;
}
