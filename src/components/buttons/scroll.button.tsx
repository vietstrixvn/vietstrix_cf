'use client';

import { useMotionEnabled } from '@/contexts/motion.context';
import { ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';

export const ScrollToTopButton: React.FC = () => {
  const motion = useMotionEnabled();
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const toggleVisibility = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
          setIsVisible(y > 300);
          setProgress(max > 0 ? Math.min(100, Math.round((y / max) * 100)) : 0);
          ticking = false;
        });
      }
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: motion ? 'smooth' : 'auto' });
  };

  return (
    <div
      className="scroll-top-control fixed right-6 flex flex-col items-center gap-3 z-50"
      style={{ bottom: 'var(--cookie-space, 1.5rem)' }}
    >
      <button
        type="button"
        onClick={scrollToTop}
        tabIndex={isVisible ? 0 : -1}
        aria-hidden={!isVisible}
        className={`group relative w-12 h-12 bg-main text-white border border-primary-300/40 shadow-[0_12px_28px_-10px_rgba(6,50,101,0.45)] hover:bg-primary-800 hover:-translate-y-0.5 flex items-center justify-center transition-all duration-300 cursor-pointer ${
          isVisible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        {/* Sharp architectural progress fill along bottom edge */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[3px] bg-primary-400 transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
        <ArrowUp size={19} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
      </button>
    </div>
  );
};
