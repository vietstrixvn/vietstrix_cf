import type { PaginatedResponse } from '@/types/base/base.type';
import type { Category } from '@/types/portfolio/category';
import { endpoints, handleAPI } from '@/apis';
import { logError } from '@/utils';
import { unstable_cache } from 'next/cache';

type CategoryJSON = Omit<Category, 'created_at' | 'updated_at'> & {
  created_at: string;
  updated_at: string;
};

interface GetCategoriesOptions {
  type?: string | null;
  status?: 'show' | 'hide' | 'draft';
  pageSize?: number;
  lang?: string;
}

// Fetch categories với Next.js cache cho ISR
export const getCategories = async (
  options: GetCategoriesOptions = {}
): Promise<CategoryJSON[]> => {
  const { type = null, status = 'show', pageSize = 100, lang = 'vi' } = options;

  // Create cache key based on options
  const cacheKey = `categories-${type || 'all'}-${status}-${pageSize}-${lang}`;

  return unstable_cache(
    async () => {
      const params = new URLSearchParams({
        status,
        page_size: pageSize.toString(),
        lang, // Changed from 'locale' back to 'lang' to match backend expectation
      });

      if (type) {
        params.append('type', type);
      }

      const results: CategoryJSON[] = [];
      do {
        const response = await handleAPI<PaginatedResponse<CategoryJSON>>(
          `${endpoints.cms.categories.list}?${params.toString()}`,
          'GET',
          undefined,
          {
            ...(process.env.NEXT_PUBLIC_SECRET_KEY && {
              'X-Property-Key': process.env.NEXT_PUBLIC_SECRET_KEY,
            }),
          }
        );

        const page = response?.data?.results;
        if (!Array.isArray(page)) throw new Error('Invalid categories response');
        results.push(...page);
        if (type !== 'blogs' || !response.data.pagination?.has_next) break;

        // The flat list uses descending IDs. The numeric next_cursor may lose precision.
        const cursor = page.at(-1)?.id;
        if (!cursor || String(cursor) === params.get('cursor')) break;
        params.set('cursor', String(cursor));
      } while (true);
      return results;
    },
    [cacheKey],
    {
      revalidate: 3600,
      tags: ['categories'],
    }
  )().catch((error) => {
    logError('[getCategories] Error fetching categories:', error);
    return [];
  });
};
