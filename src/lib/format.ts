import type { Locale } from '@/i18n/config';
import type { Property } from '@/types/property';
import type { Dictionary } from '@/i18n/getDictionary';

export function formatPrice(amount: number, locale: Locale): string {
  const formatter = new Intl.NumberFormat(locale === 'ar' ? 'ar-AE' : 'en-AE', {
    style: 'currency',
    currency: 'AED',
    maximumFractionDigits: 0,
    numberingSystem: 'latn',
  });
  return formatter.format(amount);
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-AE' : 'en-AE', {
    numberingSystem: 'latn',
  }).format(value);
}

export function formatLocation(
  property: Pick<Property, 'area' | 'city'>,
  locale: Locale,
  dict: Dictionary
): string {
  const separator = locale === 'ar' ? '، ' : ', ';
  return `${property.area[locale]}${separator}${dict.cities[property.city]}`;
}
