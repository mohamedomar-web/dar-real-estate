'use client';

import dynamic from 'next/dynamic';
import type { Property } from '@/types/property';
import type { Locale } from '@/i18n/config';

const PropertyMap = dynamic(() => import('@/components/PropertyMap'), {
  ssr: false,
  loading: () => <div className="h-[340px] w-full animate-pulse rounded-2xl bg-slate-200" />,
});

export function PropertyDetailMap({
  property,
  locale,
}: {
  property: Property;
  locale: Locale;
}) {
  return <PropertyMap properties={[property]} locale={locale} heightClass="h-[340px]" />;
}
