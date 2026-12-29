import { getPortfolioPage } from '@/libs/seo/portfolio-page';

// Resolve redirects before loading.tsx starts streaming a 200 response.
export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  await getPortfolioPage(slug, locale, 'project');
  return children;
}
