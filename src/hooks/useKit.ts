import { useEffect, useState } from 'react';
import type { Kit } from '../types/portfolio';

const STORAGE_KEY = 'portfolio-kit';
const KITS: Kit[] = ['home', 'away', 'third'];

export const KIT_LABELS: Record<Kit, string> = {
  home: 'Home Kit',
  away: 'Away Kit',
  third: 'Third Kit',
};

function isKit(value: string | null): value is Kit {
  return value === 'home' || value === 'away' || value === 'third';
}

/** Cycles Home → Away → Third kits, persisted and applied via a data attribute. */
export function useKit() {
  const [kit, setKit] = useState<Kit>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return isKit(saved) ? saved : 'home';
    } catch {
      return 'home';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.kit = kit;
    try {
      localStorage.setItem(STORAGE_KEY, kit);
    } catch {
      /* storage unavailable — theme still works for the session */
    }
  }, [kit]);

  const cycleKit = () =>
    setKit((k) => KITS[(KITS.indexOf(k) + 1) % KITS.length]);

  return { kit, cycleKit };
}
