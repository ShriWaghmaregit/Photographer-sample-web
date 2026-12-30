import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '—';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const date = new Date(year, month, day);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function generateDemoId(prefix: string): string {
  const random = Math.floor(100 + Math.random() * 900);
  return `${prefix}-2027-${random}`;
}

export function getToneFilterClass(tone?: string): string {
  switch (tone) {
    case 'mono':
      return 'grayscale contrast-[1.06] brightness-[0.98]';
    case 'golden':
      return 'sepia-[0.18] saturate-[1.08] brightness-[1.02]';
    case 'twilight':
      return 'contrast-[1.05] saturate-[0.94] brightness-[0.96]';
    case 'editorial':
      return 'sepia-[0.08] contrast-[1.04] saturate-[0.92]';
    case 'warm':
      return 'sepia-[0.12] contrast-[1.02]';
    default:
      return '';
  }
}
