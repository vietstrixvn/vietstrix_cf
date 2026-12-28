'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import styles from './intro.module.css';

export type FeaturedWork = {
  name: string;
  caption: string;
  image: string;
  slug: string;
};

export function FeaturedProject({ items }: { items: FeaturedWork[] }) {
  const vi = useLocale() === 'vi';
  const [index, setIndex] = useState(0);
  const current = index % items.length;
  const work = items[current];
  const number = (n: number) => String(n).padStart(2, '0');

  return (
    <div className={styles.featured} aria-label={vi ? 'Dự án tiêu biểu' : 'Featured projects'} role="group">
      <div className="flex items-center justify-between min-h-11">
        <span className={styles.label}>{vi ? 'Dự án tiêu biểu' : 'Featured work'}</span>
        {items.length > 1 && (
          <div className="flex items-center text-xs font-semibold tabular-nums">
            <button type="button" aria-label={vi ? 'Dự án trước' : 'Previous project'}
              onClick={() => setIndex((current + items.length - 1) % items.length)}>
              <ArrowLeft size={19} />
            </button>
            {number(current + 1)} / {number(items.length)}
            <button type="button" aria-label={vi ? 'Dự án sau' : 'Next project'}
              onClick={() => setIndex((current + 1) % items.length)}>
              <ArrowRight size={19} />
            </button>
          </div>
        )}
      </div>
      <Link href={{ pathname: '/projects/[slug]', params: { slug: work.slug } }}
        prefetch={false} className={styles.preview}>
        <div className={styles.frame}>
          <Image src={work.image} alt="" width={920} height={518}
            sizes="(max-width: 759px) 36vw, (min-width: 1650px) 638px, 39vw"
            loading="eager" fetchPriority="high" />
        </div>
        <div className="flex flex-1 items-center justify-between gap-2 min-w-0">
          <div aria-live="polite" aria-atomic="true">
            <strong className="line-clamp-2 text-base leading-tight md:text-xl xl:text-2xl">{work.name}</strong>
            <span className="mt-1 hidden min-[430px]:block text-sm text-sky-100">{work.caption}</span>
          </div>
          <ArrowUpRight className="shrink-0 w-5 md:w-7" />
        </div>
      </Link>
    </div>
  );
}
