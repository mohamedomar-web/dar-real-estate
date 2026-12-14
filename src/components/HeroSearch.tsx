'use client';

import { useState, useId } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/getDictionary';
import { formatPrice } from '@/lib/format';

export function HeroSearch({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const router = useRouter();
  const baseId = useId();
  const [purpose, setPurpose] = useState<'sale' | 'rent'>('sale');
  const [city, setCity] = useState('all');
  const [type, setType] = useState('all');
  const [maxPrice, setMaxPrice] = useState('');

  const priceOptions =
    purpose === 'sale'
      ? [2000000, 5000000, 15000000, 30000000]
      : [100000, 200000, 350000];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('purpose', purpose);
    if (city !== 'all') params.set('city', city);
    if (type !== 'all') params.set('type', type);
    if (maxPrice) params.set('maxPrice', maxPrice);
    router.push(`/${locale}/properties?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-4xl rounded-2xl bg-white/95 p-4 text-start shadow-2xl backdrop-blur-md sm:p-5">
      {/* Tabs */}
      <div className="mb-4 flex gap-2">
        {(['sale', 'rent'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setPurpose(tab);
              setMaxPrice('');
            }}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] ${
              purpose === tab
                ? 'bg-[#0F1B2D] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {dict.hero.tabs[tab]}
          </button>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <div>
          <label
            htmlFor={`${baseId}-city`}
            className="mb-1 block text-xs font-medium text-slate-500"
          >
            {dict.hero.cityLabel}
          </label>
          <select
            id={`${baseId}-city`}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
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
          <label
            htmlFor={`${baseId}-type`}
            className="mb-1 block text-xs font-medium text-slate-500"
          >
            {dict.hero.typeLabel}
          </label>
          <select
            id={`${baseId}-type`}
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          >
            <option value="all">{dict.hero.allTypes}</option>
            <option value="apartment">{dict.types.apartment}</option>
            <option value="villa">{dict.types.villa}</option>
            <option value="townhouse">{dict.types.townhouse}</option>
            <option value="penthouse">{dict.types.penthouse}</option>
            <option value="office">{dict.types.office}</option>
          </select>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <label
            htmlFor={`${baseId}-maxPrice`}
            className="mb-1 block text-xs font-medium text-slate-500"
          >
            {dict.hero.maxPriceLabel}
          </label>
          <select
            id={`${baseId}-maxPrice`}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          >
            <option value="">{dict.hero.anyPrice}</option>
            {priceOptions.map((val) => (
              <option key={val} value={String(val)}>
                {formatPrice(val, locale)}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-2 flex items-end lg:col-span-1">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C8A96A] px-5 py-2.5 text-sm font-bold text-[#0F1B2D] transition hover:bg-[#B08E4B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1B2D]"
          >
            <Search className="h-4 w-4" />
            <span>{dict.hero.searchBtn}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
