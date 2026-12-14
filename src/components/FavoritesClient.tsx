'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/getDictionary';
import { properties } from '@/data/properties';
import { useFavorites } from '@/context/FavoritesContext';
import { PropertyCard } from '@/components/PropertyCard';

export function FavoritesClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { favorites } = useFavorites();
  const savedProperties = properties.filter((p) => favorites.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-[#0F1B2D] sm:text-3xl">{dict.favorites.title}</h1>
      <p className="mt-1 text-sm text-slate-600">{dict.favorites.subtitle}</p>

      {savedProperties.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C8A96A]">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#0F1B2D]">{dict.favorites.emptyTitle}</h2>
          <p className="mt-2 text-sm text-slate-500">{dict.favorites.emptyDesc}</p>
          <Link
            href={`/${locale}/properties`}
            className="mt-6 inline-block rounded-full bg-[#0F1B2D] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#1A2C47]"
          >
            {dict.favorites.browseBtn}
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} locale={locale} dict={dict} />
          ))}
        </div>
      )}
    </div>
  );
}
