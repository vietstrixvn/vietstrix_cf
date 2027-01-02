import type { MetadataRoute } from 'next';
import { endpoints, handleAPI } from '@/apis';
import { appInfo, getLocalizedPath } from '@/constants/appInfos';
import { portfolioSitemapEntry, type PortfolioSEOContent } from '@/utils/portfolio-seo';

export const revalidate = 300;

type PortfolioPage = {
  results: (PortfolioSEOContent & { id: string })[];
  pagination: { has_next: boolean };
};

async function portfolioRoutes(type: 'blogs' | 'project', lang: 'en' | 'vi') {
  const entries: MetadataRoute.Sitemap = [];
  let cursor = '';

  // Let ISR retain the last complete sitemap if any page fails.
  for (;;) {
    const { data } = await handleAPI<{ data: PortfolioPage }>(endpoints.cms.portfolios.list, 'GET', {
      type, lang, status: 'show', page_size: 100, cursor: cursor || undefined,
    });
    if (!Array.isArray(data?.results) || typeof data.pagination?.has_next !== 'boolean') {
      throw new Error('Invalid portfolio page in sitemap');
    }
    for (const post of data.results) {
      if (!post.slug || (post.lang && post.lang !== lang) || post.type !== type) continue;
      const entry = portfolioSitemapEntry(post, lang, appInfo.domain);
      if (entry) entries.push(entry);
    }
    if (!data.pagination.has_next) return entries;

    // The API orders by descending ID. Its numeric next_cursor loses precision in JS.
    const lastId = data.results.at(-1)?.id;
    if (!lastId || !/^\d+$/.test(lastId) || (cursor && BigInt(lastId) >= BigInt(cursor))) {
      throw new Error('Invalid portfolio cursor in sitemap');
    }
    cursor = lastId;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    ['/', 'daily', 1],
    ['/agents', 'monthly', 0.8],
    ['/agents/photo', 'monthly', 0.8],
    ['/agents/effect', 'monthly', 0.8],
    ['/agents/vixi', 'monthly', 0.8],
    ['/agents/keng', 'monthly', 0.8],
    ['/about-us', 'weekly', 0.8],
    ['/services', 'weekly', 0.8],
    ['/services/ai-agent-development', 'monthly', 0.9],
    ['/services/custom-website-design', 'monthly', 0.9],
    ['/projects', 'weekly', 0.8],
    ['/blogs', 'daily', 0.7],
    ['/contact-us', 'monthly', 0.6],
  ] as const;
  const staticRoutes = pages.flatMap(([path, changeFrequency, priority]) => {
    const en = appInfo.domain + getLocalizedPath(path, 'en');
    const vi = appInfo.domain + getLocalizedPath(path, 'vi');
    return [en, vi].map(url => ({
      url, changeFrequency, priority, alternates: { languages: { en, vi } },
    }));
  });

  const content = await Promise.all([
    portfolioRoutes('blogs', 'en'),
    portfolioRoutes('blogs', 'vi'),
    portfolioRoutes('project', 'en'),
    portfolioRoutes('project', 'vi'),
  ]);
  const entries = [...staticRoutes, ...content.flat()];
  return Array.from(new Map(entries.map(entry => [entry.url, entry])).values());
}
