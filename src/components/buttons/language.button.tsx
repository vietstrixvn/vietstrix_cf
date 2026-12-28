'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'next-intl';

export const LangButton = ({ scrolled = true }: { scrolled?: boolean }) => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const handleLangChange = (lang: 'vi' | 'en') => {
    if (lang === locale) return;
    // Detail slugs are localized, so switch to the corresponding list.
    const path = pathname === '/blogs/[cate-slug]' || pathname === '/blogs/[cate-slug]/[slug]'
      ? '/blogs'
      : pathname === '/projects/[slug]' ? '/projects' : pathname;
    router.replace(path, { locale: lang });
  };

  return (
    <div className={`flex items-center text-sm lg:text-base ${scrolled ? 'text-main' : 'text-white'}`}>
      {(['en', 'vi'] as const).map(lang => (
        <div className="flex items-center" key={lang}>
          {lang === 'vi' && <span aria-hidden className="opacity-70">/</span>}
          <button type="button" onClick={() => handleLangChange(lang)}
            aria-label={lang === 'vi' ? 'Tiếng Việt' : 'English'}
            aria-pressed={locale === lang}
            className="min-w-10 min-h-11 cursor-pointer border-b-2 border-transparent transition-colors aria-pressed:text-white aria-pressed:border-current aria-pressed:bg-main">
            {lang === 'vi' ? 'VN' : 'EN'}
          </button>
        </div>
      ))}
    </div>
  );
};
