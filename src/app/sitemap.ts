import { getLocalizedPath } from '@/constants/appInfos';
import type { MetadataRoute } from 'next';
import { portfolioSitemapEntry, type PortfolioSEOContent } from '@/utils/portfolio-seo';
import { getPosts } from '@/libs/seo/getPosts';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.vietstrix.com';

  const serviceRoutes = ['/services/custom-website-design', '/services/ai-agent-development'].flatMap(path => {
    const languages = {
      en: baseUrl + getLocalizedPath(path, 'en'),
      vi: baseUrl + getLocalizedPath(path, 'vi'),
    };
    return Object.values(languages).map(url => ({
      url,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages },
    }));
  });

  const staticRoutes: MetadataRoute.Sitemap = [
    ...serviceRoutes,
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          en: baseUrl,
          vi: `${baseUrl}/vi`,
        },
      },
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/about-us`,
          vi: `${baseUrl}/vi/gioi-thieu`,
        },
      },
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/services`,
          vi: `${baseUrl}/vi/dich-vu`,
        },
      },
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/projects`,
          vi: `${baseUrl}/vi/du-an`,
        },
      },
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
      alternates: {
        languages: {
          en: `${baseUrl}/blogs`,
          vi: `${baseUrl}/vi/bai-viet`,
        },
      },
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: {
        languages: {
          en: `${baseUrl}/contact-us`,
          vi: `${baseUrl}/vi/lien-he`,
        },
      },
    },
  ];

  try {
    // Dynamic blog posts
    const [blogsEn, blogsVi, projectsEn, projectsVi] = await Promise.all([
      getPosts({ type: 'blogs', pageSize: 1000, lang: 'en' }),
      getPosts({ type: 'blogs', pageSize: 1000, lang: 'vi' }),
      getPosts({ type: 'project', pageSize: 1000, lang: 'en' }),
      getPosts({ type: 'project', pageSize: 1000, lang: 'vi' }),
    ]);

    const routes = [
      [blogsEn?.posts || [], 'en'],
      [blogsVi?.posts || [], 'vi'],
      [projectsEn?.posts || [], 'en'],
      [projectsVi?.posts || [], 'vi'],
    ] as const;
    const contentRoutes: MetadataRoute.Sitemap = routes.flatMap(([posts, locale]) =>
      posts.flatMap((post: PortfolioSEOContent) => {
        const entry = portfolioSitemapEntry(post, locale, baseUrl);
        return entry ? [entry] : [];
      })
    );

    return [...staticRoutes, ...contentRoutes];
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return staticRoutes;
  }
}
