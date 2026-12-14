'use client';

import Link from 'next/link';
import { GitCompareArrows, X } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/getDictionary';
import { useCompare } from '@/context/CompareContext';

export function CompareBar({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { compareIds, clearCompare } = useCompare();

  if (compareIds.length === 0) return null;

  return (
    <div className="fixed bottom-4 start-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-[#C8A96A]/40 bg-[#0F1B2D] px-5 py-2.5 text-white shadow-2xl rtl:translate-x-1/2 print:hidden">
      <GitCompareArrows className="h-4 w-4 text-[#C8A96A]" />
      <span className="text-xs font-semibold whitespace-nowrap">
        {compareIds.length}/3 {dict.compare.selected}
      </span>
      <Link
        href={`/${locale}/compare`}
        className="rounded-full bg-[#C8A96A] px-3.5 py-1 text-xs font-bold text-[#0F1B2D] transition hover:bg-white whitespace-nowrap"
      >
        {dict.compare.compareNow}
      </Link>
      <button
        type="button"
        onClick={clearCompare}
        aria-label={dict.compare.clear}
        className="rounded-full p-1 text-slate-300 transition hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
