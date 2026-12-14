import type { Locale } from '@/i18n/config';
import type { Property } from '@/types/property';
import type { Dictionary } from '@/i18n/getDictionary';
import { CURRENCY_RATES, type CurrencyCode } from '@/context/CurrencyContext';

export function formatPrice(amount: number, locale: Locale): string {
  return formatCurrency(amount, 'AED', locale);
}

export function formatCurrency(
  amountAed: number,
  currency: CurrencyCode,
  locale: Locale
): string {
  const converted = Math.round(amountAed * CURRENCY_RATES[currency]);
  const formatter = new Intl.NumberFormat(locale === 'ar' ? 'ar-AE' : 'en-AE', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
    numberingSystem: 'latn',
  });
  return formatter.format(converted);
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
