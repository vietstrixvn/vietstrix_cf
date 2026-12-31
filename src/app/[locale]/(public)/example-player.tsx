'use client';

import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useState, type ReactNode } from 'react';
import { useMotion } from '@/hooks/useMotion';
import styles from './intro.module.css';

type Props = {
  label: string;
  title: string;
  count: number;
  seconds: number;
  children: (index: number) => ReactNode;
};

export function ExamplePlayer({ label, title, count, seconds, children }: Props) {
  const vi = useLocale() === 'vi';
  const { ref, active } = useMotion(false, '-80px 0px');
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const current = index % count;
  const move = (step: number) => {
    setPaused(true);
    setIndex((current + step + count) % count);
  };

  return (
    <article ref={ref} data-playing={active && !paused} aria-label={title}>
      <div>
        <div className={styles.toolbar}>
          <span className={styles.label}>{label}</span>
          <div className={styles.controls} role="group" aria-label={title}>
            <div className={styles.steps} aria-hidden="true">
              {Array.from({ length: count }, (_, i) => (
                <span key={i}>
                  {current === i && (
                    <span className={styles.progress} style={{ animationDuration: `${seconds}s` }}
                      onAnimationEnd={() => setIndex((current + 1) % count)} />
                  )}
                </span>
              ))}
            </div>
            <button type="button" aria-label={vi ? 'Xem trước đó' : 'Previous example'} onClick={() => move(-1)}>
              <ChevronLeft size={19} />
            </button>
            <button type="button" className={styles.pause} onClick={() => setPaused(!paused)}
              aria-label={paused ? (vi ? 'Phát tiếp' : 'Play') : (vi ? 'Tạm dừng' : 'Pause')}>
              {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
            </button>
            <button type="button" aria-label={vi ? 'Xem tiếp' : 'Next example'} onClick={() => move(1)}>
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
        <h3>{title}</h3>
      </div>
      {children(current)}
    </article>
  );
}
