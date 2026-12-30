import type {
  AlbumTrackingRecord,
  BookingRequest,
  CalendarEntry,
  ContactInquiry,
  StudioSettings,
  TeamMember,
} from '../types';

export const DEFAULT_SETTINGS: StudioSettings = {
  brandName: 'LUMORA',
  tagline: 'Every Frame Holds Forever.',
  founder: 'Aarav Mehta',
  city: 'Mumbai, Maharashtra, India',
  addressPlaceholder: 'XYZ Studio, Mumbai, Maharashtra, India',
  emailPlaceholder: 'hello@example.com',
  phonePlaceholder: '+91 00000 00000 (Demo Placeholder)',
  businessHours: 'Tue – Sun · 10:30 AM – 7:30 PM (Demo Hours)',
  advancePercentage: 30,
  demoBannerText: 'DEMO WEBSITE — SAMPLE CONTENT · Fictional studio, prices, availability & reviews for demonstration only',
};

export const INITIAL_CALENDAR: CalendarEntry[] = [
  // Exact requested February 2027 sample dates
  { date: '2027-02-05', status: 'booked', note: 'Sample Heritage Wedding — Mumbai' },
  { date: '2027-02-08', status: 'available', note: 'Open for booking' },
  { date: '2027-02-12', status: 'available', note: 'Open for booking' },
  { date: '2027-02-14', status: 'booked', note: 'Sample Destination Wedding — Udaipur' },
  { date: '2027-02-18', status: 'available', note: 'Open for booking' },
  { date: '2027-02-21', status: 'pending', note: 'Awaiting consultation confirmation' },
  { date: '2027-02-25', status: 'available', note: 'Open for booking' },
  // Additional realistic surrounding demo entries
  { date: '2027-02-01', status: 'unavailable', note: 'Studio editing block' },
  { date: '2027-02-02', status: 'unavailable', note: 'Studio editing block' },
  { date: '2027-02-06', status: 'booked', note: 'Reception Day 2' },
  { date: '2027-02-11', status: 'pending', note: 'Temporary 48h hold' },
  { date: '2027-02-15', status: 'booked', note: 'Day 2 Ceremony' },
  { date: '2027-02-19', status: 'available', note: 'Open for booking' },
  { date: '2027-02-22', status: 'unavailable', note: 'Equipment maintenance' },
  { date: '2027-02-26', status: 'available', note: 'Open for booking' },
  { date: '2027-02-28', status: 'pending', note: 'Inquiry under review' },
  // January 2027
  { date: '2027-01-16', status: 'booked', note: 'Sample Winter Wedding' },
  { date: '2027-01-22', status: 'available', note: 'Open for booking' },
  { date: '2027-01-28', status: 'pending', note: 'Temporary hold' },
  // March 2027
  { date: '2027-03-04', status: 'available', note: 'Open for booking' },
  { date: '2027-03-07', status: 'booked', note: 'Sample Palace Wedding' },
  { date: '2027-03-14', status: 'available', note: 'Open for booking' },
  { date: '2027-03-20', status: 'pending', note: 'Proposal sent' },
];

export const INITIAL_BOOKINGS: BookingRequest[] = [
  {
    id: 'LUM-BK-2027-101',
    createdAt: '2026-12-20T10:30:00Z',
    status: 'Approved',
    fullName: 'Riya Sharma (Demo)',
    email: 'riya.demo@example.com',
    phone: '90000 00101',
    whatsapp: '90000 00101',
    city: 'Mumbai',
    brideName: 'Riya',
    groomName: 'Karan',
    weddingDate: '2027-02-05',
    alternativeDate: '2027-02-06',
    weddingVenue: 'Heritage Courtyard Pavilion (Demo)',
    weddingCity: 'Mumbai',
    weddingType: 'Traditional & Candid',
    services: ['Wedding Photography', 'Candid Photography', 'Cinematic Videography', 'Haldi', 'Reception'],
    selectedPackage: 'Signature',
    expectedBudget: '₹1,20,000 – ₹1,50,000',
    weddingDays: 2,
    additionalRequirements: 'Early morning bridal portrait window with natural sunlight.',
    message: 'Looking forward to editorial coverage for our two-day family celebration.',
    estimatedAmount: 120000,
    adminNotes: 'Sample approved record — advance demo schedule shared.',
  },
  {
    id: 'LUM-BK-2027-104',
    createdAt: '2026-12-24T14:15:00Z',
    status: 'Pending Review',
    fullName: 'Ananya Verma (Demo)',
    email: 'ananya.demo@example.com',
    phone: '90000 00104',
    whatsapp: '90000 00104',
    city: 'Udaipur',
    brideName: 'Ananya',
    groomName: 'Vivaan',
    weddingDate: '2027-02-21',
    alternativeDate: '2027-02-25',
    weddingVenue: 'Lakeside Sandstone Estate (Demo)',
    weddingCity: 'Udaipur',
    weddingType: 'Destination Wedding',
    services: ['Wedding Photography', 'Candid Photography', 'Cinematic Videography', 'Pre-Wedding', 'Drone Photography'],
    selectedPackage: 'Luxe',
    expectedBudget: '₹2,00,000+',
    weddingDays: 3,
    additionalRequirements: 'Aerial sunset shots during the courtyard pheras.',
    message: 'Interested in the Luxe package with duplicate parent albums.',
    estimatedAmount: 214000,
    adminNotes: 'Consultation slot requested (Demo).',
  },
  {
    id: 'LUM-BK-2027-109',
    createdAt: '2026-12-27T09:00:00Z',
    status: 'Request Received',
    fullName: 'Meera Joshi (Demo)',
    email: 'meera.demo@example.com',
    phone: '90000 00109',
    whatsapp: '90000 00109',
    city: 'Bhopal',
    brideName: 'Meera',
    groomName: 'Arjun',
    weddingDate: '2027-02-12',
    alternativeDate: '2027-02-18',
    weddingVenue: 'Lakeview Garden Villa (Demo)',
    weddingCity: 'Bhopal',
    weddingType: 'Intimate Wedding',
    services: ['Wedding Photography', 'Traditional Photography', 'Mehendi'],
    selectedPackage: 'Essential',
    expectedBudget: '₹50,000 – ₹80,000',
    weddingDays: 1,
    additionalRequirements: 'Compact linen album preferred.',
    message: 'We would love quiet documentary coverage for 120 guests.',
    estimatedAmount: 66000,
  },
];

export const INITIAL_ALBUM_TRACKING: AlbumTrackingRecord[] = [
  {
    trackingId: 'LUM-2027-001',
    couple: 'Riya & Karan (Demo)',
    packageName: 'Signature Package',
    weddingDate: '2026-11-18',
    expectedDelivery: '2027-01-28',
    currentStepIndex: 3,
    deliveryInstructions:
      'Hand-delivered in a linen archival slipcase inside Mumbai, Maharashtra, India or shipped via insured courier with signature confirmation. (Demo Tracking Record)',
    stages: [
      {
        name: 'Photography Completed',
        description: 'All scheduled wedding rituals, candid moments, and family portraits successfully archived.',
        status: 'Completed',
        updatedAt: '18 Nov 2026',
      },
      {
        name: 'Photo Selection',
        description: 'Curated shortlist finalized for heirloom album spreads and framing.',
        status: 'Completed',
        updatedAt: '29 Nov 2026',
      },
      {
        name: 'Editing & Color Grading',
        description: 'Signature warm-ivory film grade and fine skin-tone balancing applied to 600 frames.',
        status: 'Completed',
        updatedAt: '16 Dec 2026',
      },
      {
        name: 'Album Designing',
        description: 'In-house editorial layout team arranging your 40-page lay-flat monograph.',
        status: 'In Progress',
        updatedAt: '24 Dec 2026',
      },
      {
        name: 'Customer Approval',
        description: 'Private digital proof link shared for your final spread review and caption approval.',
        status: 'Pending',
      },
      {
        name: 'Album Printing',
        description: 'Fine-art printing on archival matte cotton paper and hand-bound linen casing.',
        status: 'Pending',
      },
      {
        name: 'Final Delivery',
        description: 'Quality inspection, wax-sealed packaging, and insured courier dispatch.',
        status: 'Pending',
      },
    ],
  },
  {
    trackingId: 'LUM-2027-002',
    couple: 'Ananya & Vivaan (Demo)',
    packageName: 'Luxe Package',
    weddingDate: '2026-10-12',
    expectedDelivery: '2027-01-10',
    currentStepIndex: 5,
    deliveryInstructions:
      'Includes flagship 50-page linen album and two mini parent replica albums shipped inside a bespoke keepsake crate. (Demo Tracking Record)',
    stages: [
      { name: 'Photography Completed', description: 'Three-day destination palace coverage archived.', status: 'Completed', updatedAt: '12 Oct 2026' },
      { name: 'Photo Selection', description: '120 hero images selected for spreads.', status: 'Completed', updatedAt: '25 Oct 2026' },
      { name: 'Editing & Color Grading', description: '1,000 images finished and delivered online.', status: 'Completed', updatedAt: '18 Nov 2026' },
      { name: 'Album Designing', description: '50-page layout crafted.', status: 'Completed', updatedAt: '02 Dec 2026' },
      { name: 'Customer Approval', description: 'Approved with zero revision rounds.', status: 'Completed', updatedAt: '10 Dec 2026' },
      { name: 'Album Printing', description: 'Linen cover embossing and page binding underway.', status: 'In Progress', updatedAt: '22 Dec 2026' },
      { name: 'Final Delivery', description: 'Ready for dispatch next week.', status: 'Pending' },
    ],
  },
];

export const INITIAL_INQUIRIES: ContactInquiry[] = [
  {
    id: 'INQ-2027-01',
    createdAt: '2026-12-26T12:00:00Z',
    name: 'Siya Malhotra (Demo)',
    email: 'siya.demo@example.com',
    phone: '90000 00201',
    eventDate: '2027-03-14',
    subject: 'Destination Wedding Inquiry',
    message: 'Exploring availability for an intimate 2-day celebration in Jaipur.',
    status: 'New',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 'tm-1', name: 'Aarav Mehta', role: 'Founder & Creative Director', experience: '8+ yrs', specialty: 'Editorial Portraiture', initials: 'AM' },
  { id: 'tm-2', name: 'Naina Kapoor', role: 'Lead Candid Photographer', experience: '6 yrs', specialty: 'Documentary Storytelling', initials: 'NK' },
  { id: 'tm-3', name: 'Kabir Deshmukh', role: 'Director of Cinematography', experience: '7 yrs', specialty: 'Anamorphic Films', initials: 'KD' },
  { id: 'tm-4', name: 'Ishaan Verma', role: 'Senior Colorist & Retoucher', experience: '5 yrs', specialty: 'Film Emulation Grading', initials: 'IV' },
  { id: 'tm-5', name: 'Meghna Nair', role: 'Heirloom Album Designer', experience: '6 yrs', specialty: 'Editorial Book Layout', initials: 'MN' },
  { id: 'tm-6', name: 'Raghav Joshi', role: 'Lead Traditional Photographer', experience: '7 yrs', specialty: 'Ritual Documentation', initials: 'RJ' },
  { id: 'tm-7', name: 'Sanya Kulkarni', role: 'Senior Film Editor', experience: '5 yrs', specialty: 'Narrative Pacing & Audio', initials: 'SK' },
  { id: 'tm-8', name: 'Vikram Rathore', role: 'Aerial & Gimbal Specialist', experience: '4 yrs', specialty: '4K Drone Cinematography', initials: 'VR' },
  { id: 'tm-9', name: 'Tara Saxena', role: 'Client Experience Manager', experience: '5 yrs', specialty: 'Timeline & Concierge', initials: 'TS' },
  { id: 'tm-10', name: 'Devansh Patidar', role: 'Associate Photographer', experience: '4 yrs', specialty: 'Cocktail & Reception', initials: 'DP' },
  { id: 'tm-11', name: 'Aanya Tiwari', role: 'Pre-Wedding Art Director', experience: '4 yrs', specialty: 'Styling & Moodboards', initials: 'AT' },
  { id: 'tm-12', name: 'Harshvardhan Gill', role: 'Backup & Technical Lead', experience: '5 yrs', specialty: 'Lighting & Data Archiving', initials: 'HG' },
];

export const STUDIO_TIMELINE = [
  {
    year: '2018',
    title: 'First Courtyard Wedding',
    description: 'Founded in Mumbai with one camera body, two prime lenses, and a quiet belief in unscripted documentary storytelling.',
  },
  {
    year: '2020',
    title: 'Cinematic Film Division',
    description: 'Expanded into dedicated multi-track wedding filmmaking with cinema-grade color grading and custom soundscapes.',
  },
  {
    year: '2022',
    title: 'Flagship Print Studio',
    description: 'Opened our sunlit album design lounge in Mumbai dedicated to cotton-rag monographs and blind-debossed linen books.',
  },
  {
    year: '2024',
    title: 'Destination Stories Across India',
    description: 'Grew to a 12-member creative collective photographing heritage weddings across Udaipur, Jaipur, Bhopal, and Goa.',
  },
  {
    year: '2026',
    title: 'Digital Client Concierge',
    description: 'Introduced live date calendars, instant estimation tools, and end-to-end heirloom album delivery tracking.',
  },
];

export const SAMPLE_AWARDS = [
  { year: '2025', title: 'Best Editorial Wedding Series', org: 'Sample Design Showcase Honor (Fictional)' },
  { year: '2024', title: 'Featured Luxury Visual Story', org: 'Monograph Weddings Anthology (Fictional)' },
  { year: '2023', title: 'Top Contemporary Film Collective', org: 'Western India Cinema Guild (Fictional)' },
  { year: '2022', title: 'Craftsmanship in Fine-Art Print', org: 'Archival Bookmaking Circle (Fictional)' },
];

export const WHY_CHOOSE_US = [
  {
    index: '01',
    title: 'Creative Storytelling',
    description: 'Every wedding is sequenced like an intimate editorial monograph with emotional pacing rather than a repetitive template.',
  },
  {
    index: '02',
    title: 'Experienced Creative Team',
    description: 'A cohesive 12-member studio of photographers, cinematographers, editors, and album designers working under one vision.',
  },
  {
    index: '03',
    title: 'Professional Equipment',
    description: 'Dual full-frame mirrorless bodies, fast cinema primes, licensed aerial drones, and redundant on-site archival storage.',
  },
  {
    index: '04',
    title: 'Premium Album Quality',
    description: 'Hand-bound lay-flat linen heirloom albums printed on archival matte cotton paper built to endure for generations.',
  },
  {
    index: '05',
    title: 'Timely Delivery',
    description: 'Structured editing milestones tracked transparently online so your family always knows when previews and albums arrive.',
  },
  {
    index: '06',
    title: 'Personalized Experience',
    description: 'From lighting walkthroughs to custom timelines, we accept a limited number of celebrations each season for undivided care.',
  },
];
