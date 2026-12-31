'use client';

import './service-motion.css';
import { useEffect, useRef, type ReactNode } from 'react';
import { useMotionEnabled } from '@/contexts/motion.context';

export function ServiceMotion({ children, className = 'website-design bg-white text-main' }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const ready = useMotionEnabled();

  useEffect(() => {
    const page = root.current;
    if (!page || !ready || !window.IntersectionObserver) return;

    const hero = page.querySelector('header');
    // Reset only outside the viewport so a slide-in cannot retrigger itself.
    const reset = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) {
          hero.classList.toggle('design-paused', !entry.isIntersecting);
        } else if (!entry.isIntersecting) {
          entry.target.classList.remove('design-enter');
        }
      }
    }, { rootMargin: '48px 0px' });
    const enter = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add('design-enter');
      }
    }, { rootMargin: '-80px 0px -96px' });
    if (hero) reset.observe(hero);
    page.querySelectorAll('section h2, #process li, .design-sequence > *, .design-row, details, .website-design #quote > div > div, [data-reveal]')
      .forEach(element => {
        enter.observe(element);
        reset.observe(element);
      });
    return () => {
      enter.disconnect();
      reset.disconnect();
    };
  }, [ready]);

  return <div ref={root} className={`service-motion ${className}`}>{children}</div>;
}
