'use client';

import { useMotionEnabled } from '@/contexts/motion.context';
import { useEffect, useState } from 'react';
import { useMediaQuery } from './use-media-query';
import { useInView } from './useInView';

export function useMotion(desktopOnly = false, rootMargin = '200px') {
  const motion = useMotionEnabled();
  const desktop = useMediaQuery('(min-width: 1024px)');
  const enabled = motion && (!desktopOnly || desktop);
  const { ref, isInView } = useInView(0, rootMargin, false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  const inView = visible && isInView;
  return { ref, inView, active: enabled && inView };
}

// The server renders readable content. Only animate once it enters the viewport.
export function reveal(element: HTMLElement | null) {
  if (!element || !window.IntersectionObserver) return;

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    element.classList.add('enter-view');
  });
  observer.observe(element);
  return () => observer.disconnect();
}
