'use client';

import type { Locale } from '@/i18n/config';
import { useCurrency } from '@/context/CurrencyContext';
import { formatNumber } from '@/lib/format';

export function AreaDisplay({
  sizeSqft,
  locale,
  sqftLabel,
  sqmLabel,
}: {
  sizeSqft: number;
  locale: Locale;
  sqftLabel: string;
  sqmLabel: string;
}) {
  const { areaUnit } = useCurrency();
  const value = areaUnit === 'sqm' ? Math.round(sizeSqft * 0.092903) : sizeSqft;
  const label = areaUnit === 'sqm' ? sqmLabel : sqftLabel;
  return (
    <>
      {formatNumber(value, locale)} {label}
    </>
  );
}
