'use client';

import type { Locale } from '@/i18n/config';
import { useCurrency } from '@/context/CurrencyContext';
import { formatCurrency } from '@/lib/format';

export function PriceDisplay({
  amountAed,
  locale,
}: {
  amountAed: number;
  locale: Locale;
}) {
  const { currency } = useCurrency();
  return <>{formatCurrency(amountAed, currency, locale)}</>;
}
