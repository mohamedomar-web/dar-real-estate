'use client';

import { useState, useId } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';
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
  const [tab, setTab] = useState<'mortgage' | 'roi'>('mortgage');

  // Mortgage state
  const [downPercent, setDownPercent] = useState(20);
  const [rate, setRate] = useState(4.5);
  const [years, setYears] = useState(25);

  // ROI state (default ~7% gross yield)
  const [annualRent, setAnnualRent] = useState(Math.round(price * 0.07));
  const [serviceCharge, setServiceCharge] = useState(Math.round(price * 0.008));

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

  const grossYield = price > 0 ? (annualRent / price) * 100 : 0;
  const netIncome = Math.max(0, annualRent - serviceCharge);
  const netRoi = price > 0 ? (netIncome / price) * 100 : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm print:hidden">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F1B2D] text-[#C8A96A]">
            {tab === 'mortgage' ? <Calculator className="h-5 w-5" /> : <TrendingUp className="h-5 w-5" />}
          </div>
          <div>
            <h3 className="text-base font-bold text-[#0F1B2D]">
              {tab === 'mortgage' ? dict.details.mortgage.title : dict.details.mortgage.tabRoi}
            </h3>
            <p className="text-xs text-slate-500">{dict.details.mortgage.subtitle}</p>
          </div>
        </div>

        <div className="inline-flex self-start rounded-xl border border-slate-200 bg-[#FAF8F5] p-1">
          <button
            type="button"
            onClick={() => setTab('mortgage')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tab === 'mortgage' ? 'bg-[#0F1B2D] text-white' : 'text-slate-600 hover:text-[#0F1B2D]'
            }`}
          >
            {dict.details.mortgage.tabMortgage}
          </button>
          <button
            type="button"
            onClick={() => setTab('roi')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tab === 'roi' ? 'bg-[#0F1B2D] text-white' : 'text-slate-600 hover:text-[#0F1B2D]'
            }`}
          >
            {dict.details.mortgage.tabRoi}
          </button>
        </div>
      </div>

      {tab === 'mortgage' ? (
        <>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor={`${baseId}-down`} className="mb-1 block text-xs font-medium text-slate-600">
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
              <label htmlFor={`${baseId}-rate`} className="mb-1 block text-xs font-medium text-slate-600">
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
              <label htmlFor={`${baseId}-years`} className="mb-1 block text-xs font-medium text-slate-600">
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
        </>
      ) : (
        <>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${baseId}-rent`} className="mb-1 block text-xs font-medium text-slate-600">
                {dict.details.mortgage.annualRent} (AED)
              </label>
              <input
                id={`${baseId}-rent`}
                type="number"
                min={0}
                step={5000}
                value={annualRent}
                onChange={(e) => setAnnualRent(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
              />
            </div>

            <div>
              <label htmlFor={`${baseId}-service`} className="mb-1 block text-xs font-medium text-slate-600">
                {dict.details.mortgage.serviceCharge} (AED)
              </label>
              <input
                id={`${baseId}-service`}
                type="number"
                min={0}
                step={1000}
                value={serviceCharge}
                onChange={(e) => setServiceCharge(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#0F1B2D] focus:border-[#C8A96A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
              />
            </div>
          </div>

          <div className="mt-5 grid gap-4 rounded-xl bg-[#FAF8F5] p-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">{dict.details.mortgage.grossYield}</p>
              <p className="text-lg font-bold text-[#0F1B2D]">{grossYield.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{dict.details.mortgage.netIncome}</p>
              <p className="text-lg font-bold text-[#0F1B2D]">
                {formatCurrency(Math.round(netIncome), currency, locale)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">{dict.details.mortgage.netRoi}</p>
              <p className="text-xl font-bold text-emerald-700">{netRoi.toFixed(1)}%</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
