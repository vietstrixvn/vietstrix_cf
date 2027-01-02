'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from '@/i18n/navigation';
import { useMotionEnabled } from '@/contexts/motion.context';

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const motion = useMotionEnabled();
  const prevPath = useRef<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Trigger crisp navigation sweep & entrance only on client route changes (never block initial SSR paint)
  useEffect(() => {
    if (prevPath.current === null) {
      prevPath.current = pathname;
      return;
    }
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    if (!motion) return;

    const overlay = overlayRef.current;
    const content = contentRef.current;
    if (!overlay || !content) return;

    overlay.removeAttribute('data-active');
    content.classList.remove('vs-page-enter');
    // Force reflow so rapid consecutive navigations replay cleanly
    void overlay.offsetWidth;
    overlay.setAttribute('data-active', 'true');
    content.classList.add('vs-page-enter');

    const timer = window.setTimeout(() => {
      overlay.removeAttribute('data-active');
      content.classList.remove('vs-page-enter');
    }, 520);

    return () => window.clearTimeout(timer);
  }, [pathname, motion]);

  // Lightweight fallback scroll progress for browsers without CSS scroll-driven animations
  useEffect(() => {
    if (typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()')) {
      return;
    }
    let ticking = false;
    const update = () => {
      ticking = false;
      const bar = progressRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return (
    <>
      {/* Global hairline scroll progress across all public pages */}
      <div ref={progressRef} aria-hidden="true" className="vs-scroll-progress" />

      {/* Non-blocking architectural route transition sweep */}
      <div ref={overlayRef} aria-hidden="true" className="vs-route-overlay">
        <div className="vs-route-sweep" />
        <div className="vs-route-veil" />
      </div>

      {/* Content wrapper for crisp entrance on route change */}
      <div ref={contentRef}>{children}</div>
    </>
  );
}
