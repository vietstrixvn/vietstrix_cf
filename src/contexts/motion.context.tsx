'use client';

import { Loader } from '@/components/loading/loader';
import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';

const Motion = createContext(false);
export const useMotionEnabled = () => useContext(Motion);
const prefersMotion = () => window.matchMedia('(prefers-reduced-motion: no-preference)');
function subscribe(update: () => void) {
  const media = prefersMotion();
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  // Keep the static layout readable until React hydrates the interactive sections.
  const enabled = useSyncExternalStore(subscribe, () => prefersMotion().matches, () => false);
  const [done, setDone] = useState(false);
  const finish = useCallback(() => setDone(true), []);
  const loading = enabled && !done;
  const ready = enabled && done;
  useEffect(() => {
    if (!loading) return;
    // The entrance normally starts on GSAP completion. Recover if that callback is lost.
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
