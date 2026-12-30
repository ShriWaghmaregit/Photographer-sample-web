import type { EstimateBreakdown, EstimateInput, PackageItem } from './types';

export const EVENT_PRICING: { id: string; label: string; cost: number }[] = [
  { id: 'Wedding', label: 'Wedding Ceremony', cost: 0 }, // covered in base
  { id: 'Pre-Wedding', label: 'Pre-Wedding Shoot', cost: 15000 },
  { id: 'Haldi', label: 'Haldi Ceremony', cost: 8000 },
  { id: 'Mehendi', label: 'Mehendi Ceremony', cost: 8000 },
  { id: 'Engagement', label: 'Engagement / Ring Ceremony', cost: 10000 },
  { id: 'Reception', label: 'Reception Evening', cost: 12000 },
];

export const PHOTOGRAPHY_TYPE_PRICING: { id: string; label: string; cost: number }[] = [
  { id: 'Traditional', label: 'Traditional Photography', cost: 0 },
  { id: 'Candid', label: 'Candid Photography', cost: 12000 },
  { id: 'Cinematic', label: 'Cinematic Filmmaking', cost: 18000 },
  { id: 'Drone', label: 'Drone Coverage', cost: 10000 },
];

export const ESTIMATOR_ADDONS: { id: string; label: string; cost: number; description: string }[] = [
  { id: 'Premium Album', label: 'Premium Album', cost: 8000, description: 'Upgraded lay-flat linen heirloom album with slipcase' },
  { id: 'Extra Photographer', label: 'Extra Photographer', cost: 12000, description: 'Dedicated second lead shooter for candid guest coverage' },
  { id: 'Cinematic Teaser', label: 'Cinematic Teaser', cost: 9000, description: '90-second graded teaser film delivered in 7 days' },
  { id: 'Drone Coverage', label: 'Drone Aerial Add-on', cost: 10000, description: 'Licensed aerial venue and baraat cinematography' },
];

export const EXTRA_DAY_RATE = 15000;

export function calculateEstimate(
  input: EstimateInput,
  packages: PackageItem[],
  advancePercentage = 30
): EstimateBreakdown {
  const pkg = packages.find((p) => p.id === input.packageId) ?? packages[0];
  const basePackagePrice = pkg?.price ?? 50000;
  const basePackageName = pkg?.name ?? 'Essential';
  const includedDays = pkg?.daysCovered ?? 1;

  const extraDays = Math.max(0, input.durationDays - includedDays);
  const extraDaysCost = extraDays * EXTRA_DAY_RATE;

  // Avoid double-charging items already included in Signature or Luxe
  const eventDetails = input.events
    .map((evId) => {
      const found = EVENT_PRICING.find((e) => e.id === evId);
      if (!found) return null;
      let cost = found.cost;
      if (pkg?.id === 'signature' && (evId === 'Pre-Wedding' || evId === 'Wedding')) {
        cost = 0;
      }
      if (pkg?.id === 'luxe' && (evId === 'Pre-Wedding' || evId === 'Wedding' || evId === 'Reception')) {
        cost = 0;
      }
      return { label: found.label, cost };
    })
    .filter((x): x is { label: string; cost: number } => x !== null);

  const eventsCost = eventDetails.reduce((acc, item) => acc + item.cost, 0);

  const photographyTypeDetails = input.photographyTypes
    .map((typeId) => {
      const found = PHOTOGRAPHY_TYPE_PRICING.find((t) => t.id === typeId);
      if (!found) return null;
      let cost = found.cost;
      if (pkg?.id === 'signature' && (typeId === 'Candid' || typeId === 'Cinematic' || typeId === 'Traditional')) {
        cost = 0;
      }
      if (pkg?.id === 'luxe') {
        cost = 0;
      }
      return { label: found.label, cost };
    })
    .filter((x): x is { label: string; cost: number } => x !== null);

  const photographyTypesCost = photographyTypeDetails.reduce((acc, item) => acc + item.cost, 0);

  const addonDetails = input.addons
    .map((addonId) => {
      const found = ESTIMATOR_ADDONS.find((a) => a.id === addonId);
      if (!found) return null;
      // Avoid double charging Drone if already selected in photographyTypes
      if (addonId === 'Drone Coverage' && input.photographyTypes.includes('Drone')) {
        return { label: `${found.label} (incl. above)`, cost: 0 };
      }
      return { label: found.label, cost: found.cost };
    })
    .filter((x): x is { label: string; cost: number } => x !== null);

  const addonsCost = addonDetails.reduce((acc, item) => acc + item.cost, 0);

  const total = basePackagePrice + extraDaysCost + eventsCost + photographyTypesCost + addonsCost;
  const advanceAmount = Math.round((total * advancePercentage) / 100);
  const remainingAmount = total - advanceAmount;

  return {
    basePackageName,
    basePackagePrice,
    includedDays,
    extraDays,
    extraDaysCost,
    eventsCost,
    eventDetails,
    photographyTypesCost,
    photographyTypeDetails,
    addonsCost,
    addonDetails,
    total,
    advanceAmount,
    remainingAmount,
  };
}
