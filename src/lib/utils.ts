import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Currency, Listing } from '@/src/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const CURRENCY_RATES: Record<Currency, { symbol: string; rate: number; label: string }> = {
  NZD: { symbol: 'NZ$', rate: 1.0, label: 'NZD (New Zealand)' },
  GBP: { symbol: '£', rate: 0.47, label: 'GBP (British Pound)' },
  AUD: { symbol: 'A$', rate: 0.92, label: 'AUD (Australian Dollar)' },
};

export function formatPrice(priceNzd: number, currency: Currency = 'NZD'): string {
  const { symbol, rate } = CURRENCY_RATES[currency] || CURRENCY_RATES.NZD;
  const converted = priceNzd * rate;
  return `${symbol}${converted.toLocaleString('en-NZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function getDealEvaluation(listing: Listing): {
  discountPercent: number;
  label: string;
  isDeal: boolean;
  colorClass: string;
  bgClass: string;
} {
  const benchmark = listing.benchmark_price_nzd || listing.price_nzd;
  const diff = benchmark - listing.price_nzd;
  const discountPercent = Math.round((diff / benchmark) * 100);

  if (discountPercent >= 12) {
    return {
      discountPercent,
      label: `Deal Alert: -${discountPercent}% vs Market`,
      isDeal: true,
      colorClass: 'text-emerald-400',
      bgClass: 'bg-emerald-500/10 border-emerald-500/30',
    };
  }
  if (discountPercent > 0) {
    return {
      discountPercent,
      label: `Below Market (-${discountPercent}%)`,
      isDeal: true,
      colorClass: 'text-teal-400',
      bgClass: 'bg-teal-500/10 border-teal-500/30',
    };
  }
  if (discountPercent === 0 || discountPercent >= -5) {
    return {
      discountPercent,
      label: 'Fair Market Value',
      isDeal: false,
      colorClass: 'text-amber-400/90',
      bgClass: 'bg-amber-500/10 border-amber-500/30',
    };
  }
  return {
    discountPercent,
    label: `Collector Grade (+${Math.abs(discountPercent)}%)`,
    isDeal: false,
    colorClass: 'text-amber-300',
    bgClass: 'bg-amber-400/10 border-amber-400/30',
  };
}
