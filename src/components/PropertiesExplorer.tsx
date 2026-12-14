'use client';

import { useState, useMemo, useId } from 'react';
import dynamic from 'next/dynamic';
import { useRouter, useSearchParams } from 'next/navigation';
import { LayoutGrid, Map as MapIcon, RotateCcw } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/getDictionary';
import { filterProperties } from '@/lib/properties';
import { formatPrice } from '@/lib/format';
import { PropertyCard } from '@/components/PropertyCard';

const PropertyMap = dynamic(() => import('@/components/PropertyMap'), {
  ssr: false,
  loading: () => <div className="h-[560px] w-full animate-pulse rounded-2xl bg-slate-200" />,
});

export function PropertiesExplorer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const baseId = useId();
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  const purpose = searchParams.get('purpose') || 'all';
  const city = searchParams.get('city') || 'all';
  const type = searchParams.get('type') || 'all';
  const beds = searchParams.get('beds') || 'any';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const sort = searchParams.get('sort') || 'newest';

  const priceOptions =
    purpose === 'rent'
      ? [75000, 100000, 150000, 250000, 350000]
      : [1000000, 2000000, 5000000, 10000000, 20000000];

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === 'all' || value === 'any') {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    if (key === 'purpose') {
      params.delete('minPrice');
      params.delete('maxPrice');
    }
    const q = params.toString();
    router.push(`/${locale}/properties${q ? `?${q}` : ''}`, { scroll: false });
  };

  const resetFilters = () => {
    router.push(`/${locale}/properties`, { scroll: false });
  };

  const results = useMemo(
    () =>
      filterProperties({
        purpose: purpose === 'all' ? undefined : purpose,
        city: city === 'all' ? undefined : city,
        type: type === 'all' ? undefined : type,
        beds: beds === 'any' ? undefined : beds,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
        sort,
      }),
    [purpose, city, type, beds, minPrice, maxPrice, sort]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1B2D] sm:text-3xl">
            {dict.properties.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{dict.properties.subtitle}</p>
        </div>

        {/* View Toggle */}
        <div className="inline-flex self-start rounded-xl border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] ${
              viewMode === 'grid' ? 'bg-[#0F1B2D] text-white' : 'text-slate-600 hover:text-[#0F1B2D]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>{dict.properties.view.grid}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('map')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] ${
              viewMode === 'map' ? 'bg-[#0F1B2D] text-white' : 'text-slate-600 hover:text-[#0F1B2D]'
            }`}
          >
            <MapIcon className="h-3.5 w-3.5" />
            <span>{dict.properties.view.map}</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          <div>
            <label htmlFor={`${baseId}-purpose`} className="mb-1 block text-xs font-medium text-slate-500">
              {dict.properties.filters.purpose}
            </label>
            <select
              id={`${baseId}-purpose`}
              value={purpose}
              onChange={(e) => updateParam('purpose', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
            >
              <option value="all">{dict.properties.filters.allPurposes}</option>
              <option value="sale">{dict.hero.tabs.sale}</option>
              <option value="rent">{dict.hero.tabs.rent}</option>
            </select>
          </div>

          <div>
            <label htmlFor={`${baseId}-city`} className="mb-1 block text-xs font-medium text-slate-500">
              {dict.properties.filters.city}
            </label>
            <select
              id={`${baseId}-city`}
              value={city}
              onChange={(e) => updateParam('city', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
            >
              <option value="all">{dict.hero.allCities}</option>
              <option value="Dubai">{dict.cities.Dubai}</option>
              <option value="Abu Dhabi">{dict.cities['Abu Dhabi']}</option>
              <option value="Sharjah">{dict.cities.Sharjah}</option>
              <option value="Riyadh">{dict.cities.Riyadh}</option>
              <option value="Jeddah">{dict.cities.Jeddah}</option>
            </select>
          </div>

          <div>
            <label htmlFor={`${baseId}-type`} className="mb-1 block text-xs font-medium text-slate-500">
              {dict.properties.filters.type}
            </label>
            <select
              id={`${baseId}-type`}
              value={type}
              onChange={(e) => updateParam('type', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
            >
              <option value="all">{dict.hero.allTypes}</option>
              <option value="apartment">{dict.types.apartment}</option>
              <option value="villa">{dict.types.villa}</option>
              <option value="townhouse">{dict.types.townhouse}</option>
              <option value="penthouse">{dict.types.penthouse}</option>
              <option value="office">{dict.types.office}</option>
            </select>
          </div>

          <div>
            <label htmlFor={`${baseId}-beds`} className="mb-1 block text-xs font-medium text-slate-500">
              {dict.properties.filters.beds}
            </label>
            <select
              id={`${baseId}-beds`}
              value={beds}
              onChange={(e) => updateParam('beds', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
            >
              <option value="any">{dict.properties.filters.anyBeds}</option>
              <option value="0">{dict.properties.studio}</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4+</option>
            </select>
          </div>

          <div>
            <label htmlFor={`${baseId}-minPrice`} className="mb-1 block text-xs font-medium text-slate-500">
              {dict.properties.filters.minPrice}
            </label>
            <select
              id={`${baseId}-minPrice`}
              value={minPrice}
              onChange={(e) => updateParam('minPrice', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
            >
              <option value="">{dict.hero.anyPrice}</option>
              {priceOptions.map((val) => (
                <option key={val} value={String(val)}>
                  {formatPrice(val, locale)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${baseId}-maxPrice`} className="mb-1 block text-xs font-medium text-slate-500">
              {dict.properties.filters.maxPrice}
            </label>
            <select
              id={`${baseId}-maxPrice`}
              value={maxPrice}
              onChange={(e) => updateParam('maxPrice', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
            >
              <option value="">{dict.hero.anyPrice}</option>
              {priceOptions.map((val) => (
                <option key={val} value={String(val)}>
                  {formatPrice(val, locale)}
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Results Count + Sort + Conditional Reset */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
        <div className="flex items-center gap-3">
          <p>
            <span className="font-bold text-[#0F1B2D]">{results.length}</span>{' '}
            {dict.properties.resultsCount}
          </p>
          {(purpose !== 'all' ||
            city !== 'all' ||
            type !== 'all' ||
            beds !== 'any' ||
            minPrice !== '' ||
            maxPrice !== '') && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#B08E4B] hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{dict.properties.filters.reset}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor={`${baseId}-sort`} className="text-xs font-medium text-slate-500">
            {dict.properties.sort.label}
          </label>
          <select
            id={`${baseId}-sort`}
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none"
          >
            <option value="newest">{dict.properties.sort.newest}</option>
            <option value="price-asc">{dict.properties.sort.priceAsc}</option>
            <option value="price-desc">{dict.properties.sort.priceDesc}</option>
          </select>
        </div>
      </div>

      {/* Empty State */}
      {results.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <h3 className="text-lg font-bold text-[#0F1B2D]">{dict.properties.emptyTitle}</h3>
          <p className="mt-2 text-sm text-slate-500">{dict.properties.emptyDesc}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-[#0F1B2D] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#1A2C47]"
          >
            {dict.properties.filters.reset}
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((property) => (
            <PropertyCard key={property.id} property={property} locale={locale} dict={dict} />
          ))}
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5 lg:max-h-[600px] lg:overflow-y-auto lg:pe-2">
            {results.map((property) => (
              <PropertyCard key={property.id} property={property} locale={locale} dict={dict} />
            ))}
          </div>
          <div className="lg:col-span-7">
            <div className="sticky top-24">
              <PropertyMap properties={results} locale={locale} heightClass="h-[600px]" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
