import { endpoints, handleAPI } from '@/apis';
import { logError } from '@/utils';
import { CodeNotFound, CodePostNotFound, CodePortfolioNotFound } from '@/utils/helpers/code.helper';
import { unstable_cache } from 'next/cache';

interface GetPostsOptions {
  page?: number;
  pageSize?: number;
  type?: string | null;
  categoryId?: string | null;
  status?: 'show' | 'hide' | 'draft';
  lang?: string;
  search?: string | null;
}

// Fetch posts với Next.js cache cho ISR
export const getPosts = async (options: GetPostsOptions = {}): Promise<any> => {
  const {
    page = 1,
    pageSize = 12,
    type = null,
    categoryId = null,
    status = 'show',
    lang = 'vi',
    search = null,
  } = options;

  // Create cache key based on options
  const cacheKey = `posts-${page}-${pageSize}-${type || 'all'}-${categoryId || 'all'}-${status}-${lang}-${search || 'none'}`;

  return unstable_cache(
    async () => {
      const params = new URLSearchParams({
        status,
        page: page.toString(),
        page_size: pageSize.toString(),
        lang,
      });

      if (type) {
        params.append('type', type);
      }

      if (categoryId) {
        params.append('category_id', categoryId);
      }

      if (search) {
        params.append('search', search);
      }

      const url = `${endpoints.cms.portfolios.list}?${params.toString()}`;

      const response = await handleAPI<any>(url, 'GET');

      if (!Array.isArray(response?.data?.results)) throw new Error('Invalid posts response');
      return {
        posts: response.data.results,
        pagination: response?.data?.pagination || {
          current_page: 1,
          page_size: pageSize,
          total_pages: 1,
          total_records: 0,
          has_next: false,
          has_prev: false,
        },
      };
    },
    [cacheKey],
    {
      revalidate: 3600,
      tags: ['posts'],
    }
  )().catch((error) => {
    logError('[getPosts] Error fetching posts:', error);
    return {
      loadFailed: true,
      posts: [],
      pagination: {
        current_page: 1,
        page_size: pageSize,
        total_pages: 1,
        total_records: 0,
        has_next: false,
        has_prev: false,
      },
    };
  });
};

// Fetch a single post by slug with Next.js cache for ISR
export const getPostBySlug = async (
  slug: string,
  locale: string,
  portfolioType?: 'blogs' | 'project'
): Promise<any> => {
  const cacheKey = `post-detail-${slug}-${locale}-${portfolioType || 'all'}`;

  return unstable_cache(
    async () => {
      const response = await handleAPI<any>(
        `${endpoints.cms.portfolios.slug(slug)}?populate=category,images,tags,creator&lang=${locale}${portfolioType ? `&type=${portfolioType}` : ''}`,
        'GET'
      );
      const post = response?.data;
      return post && (!post.status || post.status === 'show') ? post : null;
    },
    [cacheKey],
    {
      revalidate: 3600,
      tags: ['posts', `post-${slug}`],
    }
  )().catch((error) => {
    // Only a genuine miss should trigger the other-language lookup.
    if ([CodeNotFound, CodePostNotFound, CodePortfolioNotFound].includes(error?.code)) return null;
    throw error;
  });
};

