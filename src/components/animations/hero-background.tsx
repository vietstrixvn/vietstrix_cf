'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useMotion } from '@/hooks/useMotion';

const MeshGradient = dynamic(
  () => import('@paper-design/shaders-react').then(mod => mod.MeshGradient),
  { ssr: false }
);
const colors = ['#74d5fc', '#0183c4', '#004ba1', '#0987c2', '#0025a0'];

export function HeroBackground() {
  const { ref, active, inView } = useMotion(true, '0px');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!active || ready) return;
    const enable = () => {
      if (document.createElement('canvas').getContext('webgl2')) setReady(true);
    };
    if (!window.requestIdleCallback) {
      const timer = window.setTimeout(enable, 300);
      return () => window.clearTimeout(timer);
    }
    const id = requestIdleCallback(enable, { timeout: 1500 });
    return () => cancelIdleCallback(id);
  }, [active, ready]);

  return (
    <div ref={ref} aria-hidden="true" style={{ animationPlayState: inView ? 'running' : 'paused' }} className="hero-background absolute inset-0">
      {ready && active && (
        <MeshGradient className="w-full h-full" colors={colors}
          minPixelRatio={1} maxPixelCount={2000000} speed={0.25} />
      )}
    </div>
  );
}
