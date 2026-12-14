'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Heart, Menu, X, Globe } from 'lucide-react';
import { useState, Suspense } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/getDictionary';
import { useFavorites } from '@/context/FavoritesContext';
import { useCurrency, type CurrencyCode } from '@/context/CurrencyContext';
import { siteConfig } from '@/config/site';
import { BrandLogo } from '@/components/BrandLogo';

function LanguageSwitchLink({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const targetLocale = locale === 'ar' ? 'en' : 'ar';
  const restPath = pathname.replace(/^\/(ar|en)/, '') || '';
  const query = searchParams.toString();
  const href = `/${targetLocale}${restPath}${query ? `?${query}` : ''}`;

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#0F1B2D] transition hover:text-[#B08E4B]"
    >
      <Globe className="h-3.5 w-3.5 text-[#C8A96A]" />
      <span>{label}</span>
    </Link>
  );
}

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { favorites } = useFavorites();
  const { currency, setCurrency, areaUnit, setAreaUnit } = useCurrency();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/properties?purpose=sale`, label: dict.nav.buy },
    { href: `/${locale}/properties?purpose=rent`, label: dict.nav.rent },
    { href: `/${locale}/off-plan`, label: dict.nav.offPlan },
    { href: `/${locale}/properties`, label: dict.nav.properties },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href={`/${locale}`} className="flex min-w-0 items-center gap-2.5">
          <BrandLogo variant="dark" className="h-9 w-9 shrink-0 shadow-sm sm:h-10 sm:w-10" />
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-base font-bold text-[#0F1B2D] sm:text-lg">
              {dict.brand.name}
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-slate-500 sm:block">
              {locale === 'ar'
                ? 'دبي • أبوظبي • الرياض • جدة'
                : 'DUBAI • ABU DHABI • RIYADH • JEDDAH'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-slate-700 transition hover:text-[#C8A96A]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={`/${locale}/favorites`}
            aria-label={dict.nav.favorites}
            className="relative hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[#C8A96A] hover:text-[#C8A96A] md:inline-flex"
          >
            <Heart className="h-4 w-4" />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C8A96A] px-1 text-[10px] font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          {/* Grouped Controls (Desktop) */}
          <div className="hidden items-center divide-x divide-slate-200 rounded-full border border-slate-200 bg-white px-1 py-0.5 rtl:divide-x-reverse md:inline-flex">
            <Suspense fallback={<span className="px-2.5 py-1 text-xs">{dict.nav.languageSwitch}</span>}>
              <LanguageSwitchLink locale={locale} label={dict.nav.languageSwitch} />
            </Suspense>

            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-transparent px-2 py-1 text-xs font-semibold text-[#0F1B2D] focus:outline-none"
            >
              <option value="AED">AED</option>
              <option value="USD">USD</option>
              <option value="SAR">SAR</option>
            </select>

            <button
              type="button"
              onClick={() => setAreaUnit(areaUnit === 'sqft' ? 'sqm' : 'sqft')}
              aria-label="Toggle area unit"
              className="px-2.5 py-1 text-xs font-semibold text-[#0F1B2D] transition hover:text-[#B08E4B]"
            >
              {areaUnit === 'sqft' ? dict.properties.sqft : dict.properties.sqm}
            </button>
          </div>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(dict.nav.listPrefill)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap rounded-full bg-[#0F1B2D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1A2C47] xl:inline-flex"
          >
            {dict.nav.listProperty}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
              <Link
                href={`/${locale}/favorites`}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1B2D]"
              >
                <Heart className="h-3.5 w-3.5 text-[#C8A96A]" />
                <span>{dict.nav.favorites}</span>
                {favorites.length > 0 && (
                  <span className="rounded-full bg-[#C8A96A] px-1.5 text-[10px] text-white">
                    {favorites.length}
                  </span>
                )}
              </Link>
              <div className="rounded-lg border border-slate-200 bg-white">
                <Suspense fallback={<span className="px-2.5 py-1 text-xs">{dict.nav.languageSwitch}</span>}>
                  <LanguageSwitchLink locale={locale} label={dict.nav.languageSwitch} />
                </Suspense>
              </div>
              <select
                aria-label="Currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1B2D]"
              >
                <option value="AED">AED</option>
                <option value="USD">USD</option>
                <option value="SAR">SAR</option>
              </select>
              <button
                type="button"
                onClick={() => setAreaUnit(areaUnit === 'sqft' ? 'sqm' : 'sqft')}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1B2D]"
              >
                {areaUnit === 'sqft' ? dict.properties.sqft : dict.properties.sqm}
              </button>
              <Link
                href={`/${locale}/admin`}
                onClick={() => setMobileOpen(false)}
                className="ms-auto text-xs font-semibold text-slate-500 hover:text-[#0F1B2D]"
              >
                {dict.nav.admin}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
