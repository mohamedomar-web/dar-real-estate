'use client';

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';

export type CurrencyCode = 'AED' | 'USD' | 'SAR';
export type AreaUnit = 'sqft' | 'sqm';

const CURRENCY_KEY = 'dar_currency_v1';
const AREA_KEY = 'dar_area_unit_v1';

export const CURRENCY_RATES: Record<CurrencyCode, number> = {
  AED: 1,
  USD: 0.2723,
  SAR: 1.021,
};

function subscribeCurrency(callback: () => void) {
  const onStorage = () => callback();
  window.addEventListener('storage', onStorage);
  window.addEventListener('dar-currency-change', onStorage);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('dar-currency-change', onStorage);
  };
}

function getCurrencySnapshot(): CurrencyCode {
  try {
    const raw = localStorage.getItem(CURRENCY_KEY);
    if (raw === 'AED' || raw === 'USD' || raw === 'SAR') return raw;
    return 'AED';
  } catch {
    return 'AED';
  }
}

function subscribeArea(callback: () => void) {
  const onStorage = () => callback();
  window.addEventListener('storage', onStorage);
  window.addEventListener('dar-area-change', onStorage);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('dar-area-change', onStorage);
  };
}

function getAreaSnapshot(): AreaUnit {
  try {
    const raw = localStorage.getItem(AREA_KEY);
    if (raw === 'sqft' || raw === 'sqm') return raw;
    return 'sqft';
  } catch {
    return 'sqft';
  }
}

const getServerCurrency = (): CurrencyCode => 'AED';
const getServerArea = (): AreaUnit => 'sqft';

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (next: CurrencyCode) => void;
  areaUnit: AreaUnit;
  setAreaUnit: (next: AreaUnit) => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: 'AED',
  setCurrency: () => {},
  areaUnit: 'sqft',
  setAreaUnit: () => {},
});

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const currency = useSyncExternalStore(subscribeCurrency, getCurrencySnapshot, getServerCurrency);
  const areaUnit = useSyncExternalStore(subscribeArea, getAreaSnapshot, getServerArea);

  const setCurrency = (next: CurrencyCode) => {
    try {
      localStorage.setItem(CURRENCY_KEY, next);
      window.dispatchEvent(new Event('dar-currency-change'));
    } catch {
      // ignore storage errors
    }
  };

  const setAreaUnit = (next: AreaUnit) => {
    try {
      localStorage.setItem(AREA_KEY, next);
      window.dispatchEvent(new Event('dar-area-change'));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, areaUnit, setAreaUnit }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
