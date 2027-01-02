const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const sourceRoot = path.resolve(__dirname, '../src');
let currentPost, portfolioPage;
const invalidated = [];
const loaded = new Map();
function loadModule(filename) {
  if (loaded.has(filename)) return loaded.get(filename);
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText;
  const module = { exports: {} };
  const localRequire = (name) => {
    if (name === '@/apis') return {
      endpoints: { cms: { portfolios: { list: '/portfolios' } } },
      handleAPI: async (_, method, params) => ({ data: portfolioPage(params) }),
    };
    if (name === '@/constants/appInfos') return loadModule(path.join(sourceRoot, 'constants/appInfos.ts'));
    if (name === '@/utils/portfolio-seo') return helpers;
    if (name === 'next/cache') return { revalidateTag: (tag) => invalidated.push(tag), revalidatePath: () => {} };
    if (name === 'next/server') return { NextResponse: { json: (body, init) => ({ body, status: init?.status ?? 200 }) } };
    if (name === '@/libs/seo/getPosts') return { getPostBySlug: async () => currentPost };
    if (name.endsWith('logger.util')) return { logError: () => {} };
    if (name.startsWith('.')) return loadModule(path.resolve(path.dirname(filename), `${name}.ts`));
    return require(name);
  };
  new Function('require', 'module', 'exports', compiled)(localRequire, module, module.exports);
  loaded.set(filename, module.exports);
  return module.exports;
}

const helpers = loadModule(path.join(sourceRoot, 'utils/portfolio-seo.ts'));
const metadata = loadModule(path.join(sourceRoot, 'utils/metadata.utils.ts'));
const legacy = { title: 'Old article', slug: 'old-article', type: 'blogs', lang: 'en', status: 'show', category: { slug: 'engineering' }, description: '<h2>Useful content</h2><p>Actual details.</p>', created_at: '2026-05-01T00:00:00Z', updated_at: '2026-06-01T00:00:00Z' };

test('old articles retain routes and metadata without new fields', async () => {
  currentPost = { ...legacy };
  const result = await metadata.generatePostMetadata({ slug: currentPost.slug, locale: 'en' });
  assert.equal(result.title, legacy.title);
  assert.equal(result.alternates.canonical, 'https://www.vietstrix.com/blogs/engineering/old-article');
  assert.equal(result.description, 'Useful content Actual details.');
  assert.equal(result.robots.index, true);
  assert.equal(helpers.getPortfolioUrl({ ...legacy, type: 'project' }, 'vi'), 'https://www.vietstrix.com/vi/du-an/old-article');
  assert.equal(currentPost.description, legacy.description);
});

test('custom metadata controls head tags, sharing and structured data', async () => {
  currentPost = { ...legacy, metadata: { title: 'Search title', description: 'Specific description', canonical_url: 'https://www.vietstrix.com/canonical', og_image_url: 'https://cdn.example.com/image.jpg', summary: 'A factual summary.', noindex: true, nofollow: true } };
  const result = await metadata.generatePostMetadata({ slug: currentPost.slug, locale: 'en' });
  assert.equal(result.title, 'Search title');
  assert.equal(result.openGraph.title, 'Search title');
  assert.equal(result.twitter.description, 'Specific description');
  assert.equal(result.alternates.canonical, currentPost.metadata.canonical_url);
  assert.equal(result.openGraph.images[0].url, currentPost.metadata.og_image_url);
  assert.deepEqual(result.robots, { index: false, follow: false });
  const schema = metadata.generateArticleJsonLd(currentPost);
  assert.equal(schema['@type'], 'BlogPosting');
  assert.equal(schema.headline, legacy.title, 'schema headline matches visible article title');
  assert.equal(schema.abstract, 'A factual summary.');
  assert.equal(schema.mainEntityOfPage, currentPost.metadata.canonical_url);
  assert.equal(metadata.generateArticleJsonLd({ ...currentPost, type: 'project' })['@type'], 'CreativeWork');
});

test('sitemap URLs use category slugs, real timestamps and indexing preferences', () => {
  const entry = helpers.portfolioSitemapEntry(legacy, 'en', 'https://www.vietstrix.com');
  assert.equal(entry.url, 'https://www.vietstrix.com/blogs/engineering/old-article');
  assert.equal(entry.lastModified.getTime(), Date.parse(legacy.updated_at));
  assert.equal(helpers.portfolioSitemapEntry({ ...legacy, metadata: { noindex: true } }, 'en', 'https://www.vietstrix.com'), null);
  assert.equal(helpers.portfolioSitemapEntry({ ...legacy, metadata: { canonical_url: 'https://other.example.com/post' } }, 'en', 'https://www.vietstrix.com'), null);
  const invalid = helpers.resolvePortfolioSEO({ ...legacy, metadata: { canonical_url: 'javascript:alert(1)' } }, entry.url);
  assert.equal(invalid.canonical_url, entry.url);
});

test('JSON-LD cannot close its script element and image quality is configured', () => {
  const data = { headline: '</script><script>alert(1)</script>', summary: '\u2028' };
  const encoded = helpers.serializeJsonLd(data);
  assert.equal(encoded.includes('<'), false);
  assert.deepEqual(JSON.parse(encoded), data);
  const image = metadata.getOptimizedOgImageUrl('https://hcm03.vstorage.vngcloud.vn/image.jpg');
  assert.equal(new URL(image).searchParams.get('q'), '75');
});

test('all production portfolio rows retain valid URLs and legacy fallback', { skip: !process.env.VIETSTRIX_PORTFOLIO_FIXTURE }, async () => {
  const raw = fs.readFileSync(process.env.VIETSTRIX_PORTFOLIO_FIXTURE, 'utf8');
  const snapshot = JSON.parse(raw.replace(/("(?:id|\w+_id)"\s*:\s*)(\d{16,})/g, '$1"$2"'));
  const categories = new Map(snapshot.portfolio_categories.map((category) => [String(category.id), category]));
  assert.equal(snapshot.portfolios.length, 36);
  for (const row of snapshot.portfolios) {
    currentPost = { ...row, category: categories.get(String(row.category_id)), images: [], tags: [] };
    const result = await metadata.generatePostMetadata({ slug: row.slug, locale: row.lang });
    const expected = helpers.getPortfolioUrl(currentPost, row.lang);
    assert.equal(result.title, row.title);
    assert.equal(result.alternates.canonical, expected);
    assert.equal(expected.includes('[object Object]'), false);
    assert.equal(expected.includes('undefined'), false);
    assert.equal(currentPost.description, row.description);
  }
});

loadModule(path.join(sourceRoot, 'utils/__tests__/dateHelpers.test.ts'));

test('revalidation rejects missing configuration and wrong secrets', async () => {
  const previous = process.env.NEXT_PUBLIC_REVALIDATE_SECRET;
  const route = loadModule(path.join(sourceRoot, 'app/api/revalidate/route.ts'));
  try {
    delete process.env.NEXT_PUBLIC_REVALIDATE_SECRET;
    assert.equal((await route.POST({ json: async () => ({ tag: 'posts' }) })).status, 401);
    process.env.NEXT_PUBLIC_REVALIDATE_SECRET = 'unit-test-secret';
    assert.equal((await route.POST({ json: async () => ({ secret: 'wrong', tag: 'posts' }) })).status, 401);
    assert.equal((await route.POST({ json: async () => ({ secret: 'unit-test-secret', tag: 'posts' }) })).status, 200);
    assert.deepEqual(invalidated, ['posts']);
  } finally {
    if (previous === undefined) delete process.env.NEXT_PUBLIC_REVALIDATE_SECRET;
    else process.env.NEXT_PUBLIC_REVALIDATE_SECRET = previous;
  }
});

test('sitemap includes new articles, both locales and precise pagination, or rejects an incomplete refresh', async () => {
  const sitemap = loadModule(path.join(sourceRoot, 'app/sitemap.ts'));
  assert.equal(sitemap.revalidate, 300);
  const id = '923755075816394753';
  portfolioPage = ({ type, lang, cursor }) => {
    if (type !== 'blogs' || lang !== 'vi') return { results: [], pagination: { has_next: false } };
    if (cursor) assert.equal(cursor, id);
    const slug = cursor ? 'unitree-go2' : 'ben-trong-go2';
    return {
      results: [
        { ...legacy, lang, id, slug, category: { slug: 'unitree-go2' } },
        { ...legacy, id, slug: 'wrong-language' },
        { ...legacy, lang, id, slug, category: { slug: 'unitree-go2' } },
      ],
      pagination: { has_next: !cursor, next_cursor: Number(id) },
    };
  };
  const urls = (await sitemap.default()).map(entry => entry.url);
  assert.equal(urls.length, 28);
  assert.equal(new Set(urls).size, urls.length);
  for (const slug of ['', '/photo', '/effect', '/vixi', '/keng']) {
    for (const prefix of ['', '/vi']) {
      assert.ok(urls.includes('https://www.vietstrix.com' + prefix + '/agents' + slug));
    }
  }
  for (const path of ['/services/ai-agent-development', '/vi/dich-vu/xay-dung-ai-agent', '/blogs', '/vi/bai-viet', '/vi/bai-viet/unitree-go2/ben-trong-go2', '/vi/bai-viet/unitree-go2/unitree-go2']) {
    assert.ok(urls.includes('https://www.vietstrix.com' + path));
  }
  portfolioPage = () => ({ results: [] });
  await assert.rejects(sitemap.default(), /Invalid portfolio page/);
  portfolioPage = () => ({ results: [{ ...legacy, id }], pagination: { has_next: true } });
  await assert.rejects(sitemap.default(), /Invalid portfolio cursor/);
});
