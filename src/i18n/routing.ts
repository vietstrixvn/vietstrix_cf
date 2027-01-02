//i18n/routing.ts

import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'vi'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  localeDetection: false,
  pathnames: {
    '/': '/',
    '/agents': '/agents',
    '/agents/photo': '/agents/photo',
    '/agents/effect': '/agents/effect',
    '/agents/vixi': '/agents/vixi',
    '/agents/keng': '/agents/keng',
    '/about-us': {
      en: '/about-us',
      vi: '/gioi-thieu',
    },
    '/services': {
      en: '/services',
      vi: '/dich-vu',
    },
    '/services/ai-agent-development': {
      en: '/services/ai-agent-development',
      vi: '/dich-vu/xay-dung-ai-agent',
    },
    '/services/custom-website-design': {
      en: '/services/custom-website-design',
      vi: '/dich-vu/thiet-ke-website-theo-yeu-cau',
    },
    '/projects': {
      en: '/projects',
      vi: '/du-an',
    },
    '/projects/[slug]': {
      en: '/projects/[slug]',
      vi: '/du-an/[slug]',
    },
    '/blogs': {
      en: '/blogs',
      vi: '/bai-viet',
    },
    '/blogs/[cate-slug]': {
      en: '/blogs/[cate-slug]',
      vi: '/bai-viet/[cate-slug]',
    },
    '/blogs/[cate-slug]/[slug]': {
      en: '/blogs/[cate-slug]/[slug]',
      vi: '/bai-viet/[cate-slug]/[slug]',
    },
    '/contact-us': {
      en: '/contact-us',
      vi: '/lien-he',
    },
    '/privacy-policy': {
      en: '/privacy-policy',
      vi: '/privacy-policy',
    },
  },
});
