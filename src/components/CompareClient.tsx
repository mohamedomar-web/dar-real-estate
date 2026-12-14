'use client';

import Image from 'next/image';
import Link from 'next/link';
import { GitCompareArrows, Trash2, Check } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/getDictionary';
import { properties } from '@/data/properties';
import { useCompare } from '@/context/CompareContext';
import { useCurrency } from '@/context/CurrencyContext';
import { formatCurrency, formatArea, formatLocation, formatNumber } from '@/lib/format';

export function CompareClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { compareIds, toggleCompare, clearCompare } = useCompare();
  const { currency, areaUnit } = useCurrency();

  const items = properties.filter((p) => compareIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1B2D] sm:text-3xl">{dict.compare.title}</h1>
          <p className="mt-1 text-sm text-slate-600">{dict.compare.subtitle}</p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>{dict.compare.clear}</span>
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C8A96A]">
            <GitCompareArrows className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-[#0F1B2D]">{dict.compare.emptyTitle}</h2>
          <p className="mt-2 text-sm text-slate-500">{dict.compare.emptyDesc}</p>
          <Link
            href={`/${locale}/properties`}
            className="mt-6 inline-block rounded-full bg-[#0F1B2D] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#1A2C47]"
          >
            {dict.favorites.browseBtn}
          </Link>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#FAF8F5]">
                <th className="w-44 p-4 text-start text-xs font-semibold text-slate-500">
                  {dict.details.overview}
                </th>
                {items.map((p) => (
                  <th key={p.id} className="p-4 text-start align-top">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                      <Image
                        src={p.images[0]}
                        alt={p.title[locale]}
                        fill
                        sizes="280px"
                        className="object-cover"
                      />
                    </div>
                    <Link
                      href={`/${locale}/properties/${p.slug}`}
                      className="mt-3 block line-clamp-2 text-sm font-bold text-[#0F1B2D] hover:text-[#B08E4B]"
                    >
                      {p.title[locale]}
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleCompare(p.id)}
                      className="mt-2 text-[11px] font-semibold text-red-600 hover:underline"
                    >
                      {dict.compare.clear}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-4 text-xs font-semibold text-slate-500">{dict.details.mortgage.price}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 font-bold text-[#0F1B2D]">
                    {formatCurrency(p.price, currency, locale)}
                    {p.purpose === 'rent' && (
                      <span className="ms-1 text-xs font-normal text-slate-500">
                        {dict.properties.perYear}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-semibold text-slate-500">{dict.compare.pricePerUnit}</td>
                {items.map((p) => {
                  const areaVal = areaUnit === 'sqm' ? p.sizeSqft * 0.092903 : p.sizeSqft;
                  return (
                    <td key={p.id} className="p-4 text-xs font-medium text-slate-700">
                      {formatCurrency(Math.round(p.price / areaVal), currency, locale)} /{' '}
                      {areaUnit === 'sqm' ? dict.properties.sqm : dict.properties.sqft}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-4 text-xs font-semibold text-slate-500">{dict.properties.filters.city}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 text-xs text-slate-700">
                    {formatLocation(p, locale, dict)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-semibold text-slate-500">{dict.properties.beds} / {dict.properties.baths}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 text-xs text-slate-700">
                    {p.beds === 0 ? dict.properties.studio : formatNumber(p.beds, locale)} •{' '}
                    {formatNumber(p.baths, locale)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-semibold text-slate-500">{dict.properties.sqft}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 text-xs text-slate-700">
                    {formatArea(p.sizeSqft, areaUnit, locale, dict)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-semibold text-slate-500">{dict.compare.completion}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 text-xs text-slate-700">
                    {dict.completion[p.completion]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-semibold text-slate-500">{dict.compare.permit}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 text-xs font-medium text-emerald-700">
                    {p.permitAuthority} #{p.permitNumber}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-semibold text-slate-500 align-top">{dict.details.amenities}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 align-top">
                    <ul className="space-y-1">
                      {p.amenities.slice(0, 5).map((a) => (
                        <li key={a} className="flex items-center gap-1.5 text-xs text-slate-600">
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span>{dict.amenitiesList[a as keyof typeof dict.amenitiesList] || a}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
