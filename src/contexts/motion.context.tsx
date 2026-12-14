'use client';

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';

const Motion = createContext(false);
export const useMotionEnabled = () => useContext(Motion);
const subscribe = () => () => {};

export function MotionProvider({ children }: { children: ReactNode }) {
  // Keep the static layout readable until React hydrates the interactive sections.
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  return (
    <Motion.Provider value={ready}>
      <div data-motion={ready ? 'on' : 'off'} className="relative min-h-screen flex flex-col bg-white">
        {children}
      </div>
    </Motion.Provider>
  );
}
