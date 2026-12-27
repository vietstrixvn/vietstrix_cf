const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const ts = require('typescript');

function load(file, mocks = {}) {
  const source = readFileSync(require.resolve(file), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  new Function('require', 'exports', outputText)(name => mocks[name], exports);
  return exports;
}

const { groupBlogCategories } = load('../src/components/layout/public_layout/blog-groups.ts');
const root = { id: '9007199254740993', title: 'Web', slug: 'web', lang: 'vi' };
const child = { ...root, id: '9007199254740995', parent_id: root.id, title: 'CSS', slug: 'css' };

test('links children across pages without rounding the cursor', async () => {
  let calls = 0;
  const { getCategories } = load('../src/libs/seo/getCategories.ts', {
    'next/cache': { unstable_cache: fn => fn },
    '@/utils': { logError: assert.fail },
    '@/apis': {
      endpoints: { cms: { categories: { list: '/categories' } } },
      handleAPI: async path => {
        calls++;
        if (calls === 1) return { data: { results: [child], pagination: { has_next: true } } };
        assert.equal(new URL(path, 'http://localhost').searchParams.get('cursor'), child.id);
        return { data: { results: [root] } };
      },
    },
  });
  const rows = await getCategories({ type: 'blogs' });
  assert.deepEqual(groupBlogCategories(rows, 'vi'), [
    { title: 'Web', slug: 'web', children: [{ title: 'CSS', slug: 'css' }] },
  ]);
});

test('keeps flat and orphan links, filters locales and duplicates, and sorts siblings', () => {
  const rows = [
    { ...root, lang: 'en' }, child, child, root,
    { ...child, id: '7', slug: 'html', sort_order: -1 },
    { ...root, id: '8', slug: 'ai', sort_order: -1 },
    { ...child, id: '9', slug: 'go', parent_id: 'hidden' },
  ];
  const groups = groupBlogCategories(rows, 'vi');
  assert.deepEqual(groups.map(g => g.slug), ['ai', 'web', 'go']);
  assert.deepEqual(groups[1].children.map(c => c.slug), ['html', 'css']);
  assert.deepEqual(groupBlogCategories([], 'vi'), []);
});
