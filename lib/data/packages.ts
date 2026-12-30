import type { AddonItem, PackageItem } from '../types';

export const INITIAL_PACKAGES: PackageItem[] = [
  {
    id: 'essential',
    code: 'Package 01',
    name: 'Essential',
    tagline: 'Graceful single-day coverage tailored for intimate weddings and classic family storytelling.',
    price: 50000,
    daysCovered: 1,
    editedPhotos: '300 Edited Photographs',
    albumSpec: '30-Page Wedding Album',
    features: [
      'Traditional Photography',
      'Traditional Videography',
      '1 Wedding Day Coverage',
      '300 Edited Photographs',
      '30-Page Wedding Album',
      'Digital Photo Gallery',
    ],
  },
  {
    id: 'signature',
    code: 'Package 02',
    name: 'Signature',
    tagline: 'Our most requested balanced story pairing candid portraiture, cinematic film, and a pre-wedding shoot.',
    price: 120000,
    popular: true,
    daysCovered: 2,
    editedPhotos: '600 Edited Photographs',
    albumSpec: '40-Page Premium Album',
    features: [
      'Candid Photography',
      'Traditional Photography',
      'Cinematic Videography',
      'Pre-Wedding Photoshoot',
      '2-Day Wedding Coverage',
      '600 Edited Photographs',
      '40-Page Premium Album',
      'Highlight Wedding Film',
    ],
  },
  {
    id: 'luxe',
    code: 'Package 03',
    name: 'Luxe',
    tagline: 'Complete multi-day editorial production with drone aerials, teaser video, and flagship heirloom album.',
    price: 200000,
    daysCovered: 3,
    editedPhotos: '1000 Edited Photographs',
    albumSpec: '50-Page Premium Album',
    features: [
      'Premium Candid Photography',
      'Cinematic Videography',
      'Traditional Photography',
      'Drone Coverage',
      'Pre-Wedding Photoshoot',
      '3-Day Wedding Coverage',
      '1000 Edited Photographs',
      'Premium 50-Page Album',
      'Cinematic Wedding Film',
      'Teaser Video',
      'Premium Digital Gallery',
    ],
  },
];

export const PACKAGE_COMPARISON_ROWS: {
  feature: string;
  essential: string | boolean;
  signature: string | boolean;
  luxe: string | boolean;
}[] = [
  { feature: 'Wedding Coverage Duration', essential: '1 Day', signature: '2 Days', luxe: '3 Days' },
  { feature: 'Traditional Photography', essential: true, signature: true, luxe: true },
  { feature: 'Candid Photography', essential: false, signature: true, luxe: 'Premium Team' },
  { feature: 'Traditional Videography', essential: true, signature: false, luxe: false },
  { feature: 'Cinematic Videography', essential: false, signature: true, luxe: true },
  { feature: 'Pre-Wedding Photoshoot', essential: false, signature: true, luxe: true },
  { feature: 'Drone Aerial Coverage', essential: false, signature: 'Add-on', luxe: true },
  { feature: 'Teaser Video', essential: false, signature: 'Add-on', luxe: true },
  { feature: 'Highlight / Cinematic Film', essential: false, signature: 'Highlight Film', luxe: 'Full Feature Film' },
  { feature: 'Edited Photographs', essential: '300', signature: '600', luxe: '1,000' },
  { feature: 'Heirloom Album', essential: '30-Page', signature: '40-Page Premium', luxe: '50-Page Premium' },
  { feature: 'Online Digital Gallery', essential: 'Standard', signature: 'Standard', luxe: 'Premium Private' },
];

export const ADDITIONAL_SERVICES_PRICING: AddonItem[] = [
  {
    id: 'add-extra-day',
    name: 'Additional Wedding Day Coverage',
    price: 15000,
    description: 'Extend any package with an extra ceremony or celebration day.',
  },
  {
    id: 'add-drone',
    name: 'Drone Aerial Coverage',
    price: 10000,
    description: '4K overhead venue reveals and baraat aerial frames.',
  },
  {
    id: 'add-album',
    name: 'Premium Linen Album Upgrade',
    price: 8000,
    description: 'Archival cotton-rag lay-flat spreads with blind-debossed slipcase.',
  },
  {
    id: 'add-second-shooter',
    name: 'Extra Candid Photographer',
    price: 12000,
    description: 'Dedicated second lead shooter for expansive guest lists.',
  },
  {
    id: 'add-teaser',
    name: 'Express Cinematic Teaser (7 Days)',
    price: 9000,
    description: '90-second graded teaser film ready for sharing shortly after the wedding.',
  },
  {
    id: 'add-parent-album',
    name: 'Mini Parent Duplicate Albums (Set of 2)',
    price: 14000,
    description: 'Compact linen replica albums crafted for both families.',
  },
];
