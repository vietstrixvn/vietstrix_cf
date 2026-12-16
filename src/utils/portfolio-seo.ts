export interface PortfolioSEO {
  title?: string;
  description?: string;
  canonical_url?: string;
  og_image_url?: string;
  summary?: string;
  noindex?: boolean;
  nofollow?: boolean;
}

export interface PortfolioSEOContent {
  title?: string;
  slug?: string;
  type?: string;
  status?: string;
  lang?: string;
  description?: string | null;
  excerpt?: string;
  thumbnail?: string;
  images?: { url?: string }[];
  image_media?: { url?: string } | null;
  category?: { slug?: string; title?: string } | null;
  created_at?: string;
  updated_at?: string;
  metadata?: PortfolioSEO | null;
  seo?: PortfolioSEO | null;
}

export function getPortfolioUrl(post: PortfolioSEOContent, locale = 'en', baseUrl = 'https://www.vietstrix.com'): string {
  const base = baseUrl.replace(/\/$/, '');
  const project = post.type === 'project' || post.type === 'projects';
  if (project) return `${base}${locale === 'vi' ? '/vi/du-an' : '/projects'}/${post.slug}`;
  return `${base}${locale === 'vi' ? '/vi/bai-viet' : '/blogs'}/${post.category?.slug || 'tin-tuc'}/${post.slug}`;
}

function safeWebUrl(value: string | undefined, fallback = ''): string {
  if (!value) return fallback;
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password && !url.hash ? value : fallback;
  } catch {
    return fallback;
  }
}

function legacyDescription(post: PortfolioSEOContent): string {
  return (post.excerpt || post.description || '')
    .replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160);
}

export function resolvePortfolioSEO(post: PortfolioSEOContent, fallbackUrl: string) {
  const stored = post.metadata ?? {};
  const resolved = post.seo ?? {};
  return {
    title: stored.title || resolved.title || post.title || '',
    description: stored.description || resolved.description || legacyDescription(post),
    canonical_url: safeWebUrl(stored.canonical_url || resolved.canonical_url, fallbackUrl),
    og_image_url: safeWebUrl(stored.og_image_url || resolved.og_image_url) || post.thumbnail || post.images?.[0]?.url || post.image_media?.url || '',
    summary: stored.summary || resolved.summary || '',
    noindex: Boolean((post.status && post.status !== 'show') || (stored.noindex ?? resolved.noindex ?? false)),
    nofollow: stored.nofollow ?? resolved.nofollow ?? false,
  };
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

export function portfolioSitemapEntry(post: PortfolioSEOContent, locale: string, baseUrl: string) {
  const url = getPortfolioUrl(post, locale, baseUrl);
  const seo = resolvePortfolioSEO(post, url);
  if (seo.noindex || seo.canonical_url !== url) return null;
  const modified = post.updated_at || post.created_at;
  return {
    url,
    ...(modified && !Number.isNaN(Date.parse(modified)) ? { lastModified: new Date(modified) } : {}),
    changeFrequency: post.type === 'project' ? 'monthly' as const : 'weekly' as const,
    priority: post.type === 'project' ? 0.7 : 0.6,
  };
}
