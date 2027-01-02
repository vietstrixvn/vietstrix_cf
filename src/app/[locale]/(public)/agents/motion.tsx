'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useMotionEnabled } from '@/contexts/motion.context';
import { agents, catalog, type Agent } from './catalog';

export function AgentMotion({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const ready = useMotionEnabled();

  useEffect(() => {
    const page = root.current;
    if (!page || !ready || !window.IntersectionObserver) return;

    const enter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('ag-in');
          }
        }
      },
      { rootMargin: '-40px 0px -64px' },
    );

    const reset = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            entry.target.classList.remove('ag-in');
          }
        }
      },
      { rootMargin: '80px 0px' },
    );

    const targets = page.querySelectorAll(
      '[data-ag-reveal], .ag-card, .ag-photo-tools article, .ag-formats > div, .ag-window, .agent-run, .ag-screens, .ag-closing details, .ag-next-card, section h2',
    );
    targets.forEach((el) => {
      enter.observe(el);
      reset.observe(el);
    });

    return () => {
      enter.disconnect();
      reset.disconnect();
    };
  }, [ready]);

  return (
    <div ref={root} className={`ag-motion ${className}`}>
      {children}
    </div>
  );
}

export function AgentSubnav({ active, vi }: { active: Agent; vi: boolean }) {
  const data = catalog(vi);
  const current = data[active];

  return (
    <div className="ag-subnav">
      <div className="ag-subnav-inner">
        <div className="ag-crumb">
          <Link href="/agents" className="ag-back">
            <ArrowLeft size={14} />
            <span>{vi ? 'Tất cả Agents' : 'All Agents'}</span>
          </Link>
          <span className="ag-slash" aria-hidden="true">
            /
          </span>
          <span className="ag-current">
            {current.index} · {current.name}
          </span>
        </div>

        <nav className="ag-switcher" aria-label={vi ? 'Chuyển nhanh agent' : 'Switch agent'}>
          {agents.map((id) => {
            const item = data[id];
            const isCurrent = id === active;
            return (
              <Link
                key={id}
                href={`/agents/${id}`}
                aria-current={isCurrent ? 'page' : undefined}
                className={isCurrent ? 'ag-tab is-active' : 'ag-tab'}
              >
                <span className="ag-tab-idx">{item.index}</span>
                <span>{item.shortName}</span>
                {!isCurrent && <ArrowUpRight size={13} className="ag-tab-arrow" />}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
