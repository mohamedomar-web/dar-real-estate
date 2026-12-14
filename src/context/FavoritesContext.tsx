'use client';

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';

const STORAGE_KEY = 'dar_favorites_v1';
const EMPTY: string[] = [];
let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY;

function subscribe(callback: () => void) {
  const onStorage = () => callback();
  window.addEventListener('storage', onStorage);
  window.addEventListener('dar-favorites-change', onStorage);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('dar-favorites-change', onStorage);
  };
}

function getSnapshot(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      if (raw) {
        const parsed = JSON.parse(raw);
        cachedParsed = Array.isArray(parsed) ? parsed : EMPTY;
      } else {
        cachedParsed = EMPTY;
      }
    }
    return cachedParsed;
  } catch {
    return EMPTY;
  }
}

function getServerSnapshot(): string[] {
  return EMPTY;
}

interface FavoritesContextValue {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextValue>({
  favorites: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
});

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const favorites = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleFavorite = (id: string) => {
    const next = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event('dar-favorites-change'));
    } catch {
      // ignore storage errors
    }
  };

  const isFavorite = (id: string) => favorites.includes(id);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
