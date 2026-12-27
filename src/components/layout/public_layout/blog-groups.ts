import type { Category, CategoryData } from '@/types/portfolio/category';

type BlogCategory = CategoryData & Pick<Category, 'parent_id' | 'sort_order'> & {
  lang?: string;
  locale?: string;
};
type Topic = Pick<CategoryData, 'slug' | 'title'>;
export type BlogGroup = Topic & { children: Topic[] };

export function groupBlogCategories(categories: BlogCategory[], locale: string) {
  const seen = new Set<string>();
  const visible = categories.filter(({ lang, locale: language, slug, title }) => {
    if ((lang ?? language) !== locale || !slug || !title || seen.has(slug)) return false;
    seen.add(slug);
    return true;
  }).sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  const roots = new Map<string, BlogGroup>();
  for (const { id, parent_id, slug, title } of visible) {
    if (!parent_id) roots.set(id, { slug, title, children: [] });
  }

  for (const { id, parent_id, slug, title } of visible) {
    if (!parent_id) continue;
    const parent = roots.get(parent_id);
    if (parent) parent.children.push({ slug, title });
    // A visible child can outlive its parent in the public list.
    else roots.set(id, { slug, title, children: [] });
  }
  return [...roots.values()];
}
