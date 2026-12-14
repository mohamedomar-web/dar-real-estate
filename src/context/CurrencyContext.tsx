'use client';

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';

export type CurrencyCode = 'AED' | 'USD' | 'SAR';

const STORAGE_KEY = 'dar_currency_v1';

export const CURRENCY_RATES: Record<CurrencyCode, number> = {
  AED: 1,
  USD: 0.2723,
  SAR: 1.021,
};

function subscribe(callback: () => void) {
  const onStorage = () => callback();
  window.addEventListener('storage', onStorage);
  window.addEventListener('dar-currency-change', onStorage);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('dar-currency-change', onStorage);
  };
}

function getSnapshot(): CurrencyCode {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === 'AED' || raw === 'USD' || raw === 'SAR') {
      return raw;
    }
    return 'AED';
  } catch {
    return 'AED';
  }
}

function getServerSnapshot(): CurrencyCode {
  return 'AED';
}

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (next: CurrencyCode) => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: 'AED',
  setCurrency: () => {},
});

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const currency = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setCurrency = (next: CurrencyCode) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event('dar-currency-change'));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
