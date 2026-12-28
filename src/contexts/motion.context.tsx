'use client';

import { Loader } from '@/components/loading/loader';
import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';

const Motion = createContext(false);
export const useMotionEnabled = () => useContext(Motion);
const subscribe = () => () => {};

export function MotionProvider({ children }: { children: ReactNode }) {
  // Keep the static layout readable until React hydrates the interactive sections.
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [ready, setReady] = useState(false);
  const finish = useCallback(() => setReady(true), []);
  const loading = hydrated && !ready;

  useEffect(() => {
    if (!loading) return;
    // Recover if GSAP never calls onLoadingComplete.
    const fallback = window.setTimeout(finish, 3500);
    return () => window.clearTimeout(fallback);
  }, [loading, finish]);

  return (
    <Motion.Provider value={ready}>
      {loading && <Loader duration={500} onLoadingComplete={finish} />}
      <div data-motion={ready ? 'on' : 'off'} className="relative min-h-screen flex flex-col bg-white">
        {children}
      </div>
    </Motion.Provider>
  );
}
