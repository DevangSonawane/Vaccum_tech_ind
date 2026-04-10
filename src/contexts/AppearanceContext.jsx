import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'vdt.appearance.surface';

const AppearanceContext = createContext(undefined);

function applySurfaceToDom(surface) {
  const root = document.documentElement;
  root.dataset.surface = surface;
}

export function AppearanceProvider({ children }) {
  const [surface, setSurface] = useState('glass');

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'glass' || saved === 'solid') {
      setSurface(saved);
      applySurfaceToDom(saved);
      return;
    }
    applySurfaceToDom('glass');
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, surface);
    applySurfaceToDom(surface);
  }, [surface]);

  const value = useMemo(() => ({ surface, setSurface }), [surface]);

  return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}

export function useAppearance() {
  const ctx = useContext(AppearanceContext);
  if (!ctx) throw new Error('useAppearance must be used within an AppearanceProvider');
  return ctx;
}
