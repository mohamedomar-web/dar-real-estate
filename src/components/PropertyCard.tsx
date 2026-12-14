'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BedDouble, Bath, Maximize2, Heart, MapPin, ShieldCheck, ArrowLeftRight } from 'lucide-react';
import type { Property } from '@/types/property';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/getDictionary';
import { formatCurrency, formatNumber, formatLocation, formatArea } from '@/lib/format';
import { useFavorites } from '@/context/FavoritesContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useCompare } from '@/context/CompareContext';

export function PropertyCard({
  property,
  locale,
  dict,
}: {
  property: Property;
  locale: Locale;
  dict: Dictionary;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { currency, areaUnit } = useCurrency();
  const { isCompared, toggleCompare } = useCompare();
  const fav = isFavorite(property.id);
  const compared = isCompared(property.id);

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Link href={`/${locale}/properties/${property.slug}`} className="block h-full w-full">
          <Image
            src={property.images[0]}
            alt={property.title[locale]}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute top-3 start-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-[#0F1B2D]/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {dict.purpose[property.purpose]}
          </span>
          {property.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0F1B2D] shadow-sm backdrop-blur-sm">
              <ShieldCheck className="h-3 w-3 text-[#C8A96A]" />
              <span>{dict.properties.verified}</span>
            </span>
          )}
          {property.completion === 'off-plan' && (
            <span className="rounded-full bg-[#C8A96A] px-3 py-1 text-xs font-semibold text-[#0F1B2D]">
              {dict.completion['off-plan']}
            </span>
          )}
        </div>

        {/* Favorite & Compare Actions */}
        <div className="absolute top-3 end-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleCompare(property.id)}
            aria-label={dict.properties.compare}
            title={dict.properties.compare}
            className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition ${
              compared
                ? 'bg-[#0F1B2D] text-[#C8A96A]'
                : 'bg-white/90 text-slate-700 hover:bg-white hover:text-[#0F1B2D]'
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            aria-label={dict.nav.favorites}
            className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition ${
              fav
                ? 'bg-[#C8A96A] text-white'
                : 'bg-white/90 text-slate-700 hover:bg-white hover:text-[#C8A96A]'
            }`}
          >
            <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-lg font-bold text-[#0F1B2D]">
            {formatCurrency(property.price, currency, locale)}
            {property.purpose === 'rent' && (
              <span className="ms-1 text-xs font-normal text-slate-500">
                {dict.properties.perYear}
              </span>
            )}
          </p>
          <span className="text-xs font-medium text-[#B08E4B]">
            {dict.types[property.type]}
          </span>
        </div>

        <Link href={`/${locale}/properties/${property.slug}`}>
          <h3 className="mt-2 line-clamp-2 min-h-[2.75rem] text-base font-bold leading-snug text-[#0F1B2D] transition group-hover:text-[#B08E4B]">
            {property.title[locale]}
          </h3>
        </Link>

        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C8A96A]" />
          <span>{formatLocation(property, locale, dict)}</span>
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="truncate">
              {property.beds === 0
                ? dict.properties.studio
                : `${formatNumber(property.beds, locale)} ${dict.properties.beds}`}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="truncate">
              {formatNumber(property.baths, locale)} {dict.properties.baths}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="truncate">{formatArea(property.sizeSqft, areaUnit, locale, dict)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
