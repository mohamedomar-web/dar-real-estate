'use client';

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';

const STORAGE_KEY = 'dar_compare_v1';
const EMPTY: string[] = [];
let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY;

function subscribe(callback: () => void) {
  const onStorage = () => callback();
  window.addEventListener('storage', onStorage);
  window.addEventListener('dar-compare-change', onStorage);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('dar-compare-change', onStorage);
  };
}

function getSnapshot(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      if (raw) {
        const parsed = JSON.parse(raw);
        cachedParsed = Array.isArray(parsed) ? parsed.slice(0, 3) : EMPTY;
      } else {
        cachedParsed = EMPTY;
      }
    }
    return cachedParsed;
  } catch {
    return EMPTY;
  }
}

const getServerSnapshot = (): string[] => EMPTY;

interface CompareContextValue {
  compareIds: string[];
  toggleCompare: (id: string) => void;
  isCompared: (id: string) => boolean;
  clearCompare: () => void;
}

const CompareContext = createContext<CompareContextValue>({
  compareIds: [],
  toggleCompare: () => {},
  isCompared: () => false,
  clearCompare: () => {},
});

export function CompareProvider({ children }: { children: ReactNode }) {
  const compareIds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const save = (next: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event('dar-compare-change'));
    } catch {
      // ignore storage errors
    }
  };

  const toggleCompare = (id: string) => {
    if (compareIds.includes(id)) {
      save(compareIds.filter((item) => item !== id));
    } else if (compareIds.length < 3) {
      save([...compareIds, id]);
    } else {
      save([...compareIds.slice(1), id]);
    }
  };

  const isCompared = (id: string) => compareIds.includes(id);
  const clearCompare = () => save([]);

  return (
    <CompareContext.Provider value={{ compareIds, toggleCompare, isCompared, clearCompare }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  return useContext(CompareContext);
}
