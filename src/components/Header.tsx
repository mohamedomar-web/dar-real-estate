'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Heart, Menu, X, Globe, ShieldCheck } from 'lucide-react';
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
      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1B2D] transition hover:border-[#C8A96A] hover:text-[#B08E4B]"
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
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href={`/${locale}`} className="flex items-center gap-2.5">
          <BrandLogo variant="dark" className="h-10 w-10 shrink-0 shadow-sm" />
          <div className="leading-tight">
            <span className="block text-base font-bold text-[#0F1B2D] sm:text-lg">
              {dict.brand.name}
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-slate-500 sm:block">
              {locale === 'ar' ? 'دبي • أبوظبي • الشارقة' : 'DUBAI • ABU DHABI • SHARJAH'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition hover:text-[#C8A96A]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href={`/${locale}/favorites`}
            aria-label={dict.nav.favorites}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[#C8A96A] hover:text-[#C8A96A]"
          >
            <Heart className="h-4 w-4" />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C8A96A] px-1 text-[10px] font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link
            href={`/${locale}/admin`}
            className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#0F1B2D] hover:text-[#0F1B2D] sm:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#C8A96A]" />
            <span>{dict.nav.admin}</span>
          </Link>

          <Suspense fallback={<span className="px-3 py-1.5 text-xs">{dict.nav.languageSwitch}</span>}>
            <LanguageSwitchLink locale={locale} label={dict.nav.languageSwitch} />
          </Suspense>

          <select
            aria-label="Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none"
          >
            <option value="AED">AED</option>
            <option value="USD">USD</option>
            <option value="SAR">SAR</option>
          </select>

          <button
            type="button"
            onClick={() => setAreaUnit(areaUnit === 'sqft' ? 'sqm' : 'sqft')}
            aria-label="Toggle area unit"
            className="hidden rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F1B2D] transition hover:border-[#C8A96A] sm:inline-flex"
          >
            {areaUnit === 'sqft' ? dict.properties.sqft : dict.properties.sqm}
          </button>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(dict.nav.listPrefill)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-[#0F1B2D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1A2C47] lg:inline-flex"
          >
            {dict.nav.listProperty}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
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
            <Link
              href={`/${locale}/admin`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {dict.nav.admin}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
