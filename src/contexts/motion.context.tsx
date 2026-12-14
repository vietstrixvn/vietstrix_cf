'use client';

import { Loader } from '@/components/loading/loader';
import { createContext, useCallback, useContext, useState, useSyncExternalStore, type ReactNode } from 'react';

const Motion = createContext(false);
export const useMotionEnabled = () => useContext(Motion);
const subscribe = () => () => {};

export function MotionProvider({ children }: { children: ReactNode }) {
  // Keep the static layout readable until React hydrates the interactive sections.
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [done, setDone] = useState(false);
  const finish = useCallback(() => setDone(true), []);
  const loading = hydrated && !done && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ready = hydrated && !loading;
  return (
    <Motion.Provider value={ready}>
      {loading && <Loader duration={500} onLoadingComplete={finish} />}
      <div data-motion={ready ? 'on' : 'off'} className="relative min-h-screen flex flex-col bg-white">
        {children}
      </div>
    </Motion.Provider>
  );
}
