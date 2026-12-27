import NavBarClient from './nav.client';
import { getCategories } from '@/libs';
import { groupBlogCategories } from './blog-groups';

export const revalidate = 3600;

export default async function NavBar({ locale = 'vi' }: { locale?: string }) {
  const categories = await getCategories({ type: 'blogs', status: 'show', lang: locale });
  return <NavBarClient groups={groupBlogCategories(categories, locale)} />;
}
