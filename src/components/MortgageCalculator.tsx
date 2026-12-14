'use client';

import { useState, useId } from 'react';
import { Calculator } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/getDictionary';
import { formatCurrency } from '@/lib/format';
import { useCurrency } from '@/context/CurrencyContext';

export function MortgageCalculator({
  price,
  locale,
  dict,
}: {
  price: number;
  locale: Locale;
  dict: Dictionary;
}) {
  const baseId = useId();
  const { currency } = useCurrency();
  const [downPercent, setDownPercent] = useState(20);
  const [rate, setRate] = useState(4.5);
  const [years, setYears] = useState(25);

  const downPayment = (price * downPercent) / 100;
  const loanAmount = Math.max(0, price - downPayment);
  const monthlyRate = rate / 100 / 12;
  const totalMonths = years * 12;

  let monthlyPayment = 0;
  if (loanAmount > 0 && totalMonths > 0) {
    if (monthlyRate === 0) {
      monthlyPayment = loanAmount / totalMonths;
    } else {
      const factor = Math.pow(1 + monthlyRate, totalMonths);
      monthlyPayment = (loanAmount * (monthlyRate * factor)) / (factor - 1);
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F1B2D] text-[#C8A96A]">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-[#0F1B2D]">{dict.details.mortgage.title}</h3>
          <p className="text-xs text-slate-500">{dict.details.mortgage.subtitle}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor={`${baseId}-down`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            {dict.details.mortgage.downPayment}
          </label>
          <input
            id={`${baseId}-down`}
            type="number"
            min={5}
            max={80}
            value={downPercent}
            onChange={(e) => setDownPercent(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-rate`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            {dict.details.mortgage.interestRate}
          </label>
          <input
            id={`${baseId}-rate`}
            type="number"
            min={1}
            max={15}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          />
        </div>

        <div>
          <label
            htmlFor={`${baseId}-years`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            {dict.details.mortgage.years}
          </label>
          <input
            id={`${baseId}-years`}
            type="number"
            min={5}
            max={30}
            value={years}
            onChange={(e) => setYears(Number(e.target.value) || 1)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl bg-[#FAF8F5] p-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs text-slate-500">{dict.details.mortgage.monthlyPayment}</p>
          <p className="text-2xl font-bold text-[#0F1B2D]">
            {formatCurrency(Math.round(monthlyPayment), currency, locale)}
          </p>
        </div>
        <div className="sm:text-end">
          <p className="text-xs text-slate-500">{dict.details.mortgage.loanAmount}</p>
          <p className="text-sm font-semibold text-slate-700">
            {formatCurrency(Math.round(loanAmount), currency, locale)}
          </p>
        </div>
      </div>
    </div>
  );
}
