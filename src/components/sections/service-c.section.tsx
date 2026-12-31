'use client';

import { useState, useCallback } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useScrollPin } from '@/hooks/useScrollPin';
import { reveal } from '@/hooks/useMotion';
import { Illustration } from '../animations/illustration';
import split from './pixel-split.module.css';
import styles from './service-c.module.css';

const services = [
  ['DevelopmentCard', 'Phát triển website trọn gói', 'End-to-End Web Development', 'step.q1'],
  ['AgentCard', 'Xây dựng AI Agent', 'Custom AI Agent Development', 'agentDescription'],
  ['AiToCodeCard', 'Từ thiết kế AI đến website', 'AI Design to Real Website', 'step.q2'],
  ['UxUiCard', 'Thiết kế sản phẩm và UI/UX', 'Product Design & UI/UX', 'step.q3'],
  ['SystemCard', 'Tối ưu hệ thống web', 'Web Systems & Optimization', 'step.q4'],
  ['MvpCard', 'Phát triển MVP cho startup', 'MVP Development for Startups', 'step.q5'],
  ['RedesignCard', 'Thiết kế lại website', 'Website Redesign & Revamp', 'step.q6'],
] as const;

export default function ServicesAnimationSection() {
  const vi = useLocale() === 'vi';
  const t = useTranslations('Service.Services');
  const [active, setActive] = useState(0);
  const handleProgress = useCallback((progress: number) => {
    setActive(Math.min(Math.floor(progress * services.length), services.length - 1));
  }, []);
  const pinRef = useScrollPin<HTMLDivElement>({ end: '+=250%', onProgress: handleProgress });

  function selectService(index: number) {
    const spacer = pinRef.current?.closest('.pin-spacer');
    if (!spacer) return;
    const start = window.scrollY + spacer.getBoundingClientRect().top;
    const range = spacer.clientHeight - window.innerHeight;
    window.scrollTo({ top: start + range * (index + 0.5) / services.length, behavior: 'instant' });
  }

  const heading = vi ? 'Dịch vụ' : 'Our services';
  return (
    <>
      <div className="service-list lg:hidden flex flex-col gap-6 py-10">
        <h2 className={styles.heading}>{heading}</h2>
        {services.map(([card, vn, en, description], i) => (
          <article key={card} ref={reveal} className={styles.mobile}>
            <h3>0{i + 1} / {vi ? vn : en}</h3>
            <p>{t(description)}</p>
            <div className="service-art"><Illustration name={card} /></div>
          </article>
        ))}
      </div>
      <div ref={pinRef} className={`service-stack hidden lg:flex h-screen ${split.split} ${styles.stack}`}>
        <div className={styles.menu}>
          <h2 className={styles.heading}>{heading}</h2>
          {services.map(([card, vn, en, description], i) => (
            <div key={card} className={active === i ? 'opacity-100' : undefined}>
              <h3>
                <button type="button" aria-expanded={active === i} aria-controls={card}
                  onClick={() => selectService(i)}>
                  <span>0{i + 1}</span>{vi ? vn : en}
                </button>
              </h3>
              <div id={card} aria-hidden={active !== i}><p>{t(description)}</p></div>
            </div>
          ))}
        </div>
        <div className={styles.stage}>
          <div className={styles.caption}>
            <span>0{active + 1} / 0{services.length}</span>
            <Link href="/services">{vi ? 'Tất cả dịch vụ' : 'All services'} <ArrowUpRight size={17} /></Link>
          </div>
          <div className={styles.frame}>
            <Illustration name={services[active][0]} />
          </div>
        </div>
      </div>
    </>
  );
}
