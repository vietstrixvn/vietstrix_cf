import { notFound, permanentRedirect } from 'next/navigation';
import { cache } from 'react';
import { getPortfolioUrl } from '@/utils/portfolio-seo';
import { getPostBySlug } from './getPosts';

// Old language alternates reused slugs even when only one translation existed.
export const getPortfolioPage = cache(async (slug: string, locale: string, type: 'blogs' | 'project', category?: string) => {
  if (!slug || /[/?#\[\]]/.test(slug)) notFound();
  const other = locale === 'vi' ? 'en' : 'vi';
  const post = await getPostBySlug(slug, locale, type) ?? await getPostBySlug(slug, other, type);
  if (!post || post.slug !== slug || post.type !== type || !['vi', 'en'].includes(post.lang)) notFound();

  if (post.lang !== locale || (type === 'blogs' && category !== (post.category?.slug || 'tin-tuc'))) {
    permanentRedirect(new URL(getPortfolioUrl(post, post.lang)).pathname);
  }
  return post;
});
