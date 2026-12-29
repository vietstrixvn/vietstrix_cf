const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

function load(file, mocks = {}, window) {
  const source = fs.readFileSync(path.join(__dirname, '../src', file), 'utf8');
  const {outputText} = ts.transpileModule(source, {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020},
  });
  const exports = {};
  new Function('require', 'exports', 'window', outputText)(name => mocks[name] ?? require(name), exports, window);
  return exports;
}

test('only a confirmed save emits one lead, with no contact fields, on the public site', async () => {
  const events = [];
  const browser = {
    location: {hostname: 'www.vietstrix.com', pathname: '/vi/lien-he'},
    gtag: (...args) => events.push(args),
  };
  const analytics = load('utils/analytics.ts', {}, browser);
  let result;
  const {useCreateContact} = load('hooks/contact/useContact.ts', {
    '@/utils/analytics': analytics,
    '@/apis': {endpoints: {cms: {contacts: {list: '/contacts'}}}, handleAPI: async () => result},
    '@tanstack/react-query': {
      useQueryClient: () => ({invalidateQueries() {}}),
      useMutation: options => async () => options.onSuccess(await options.mutationFn({email: 'test@example.org'})),
    },
    '../use-error-handler': {useErrorHandler: () => ({handleSuccess() {}})},
  });
  const submit = useCreateContact('contact_form');
  for (result of [null, {success:false, code:0, data:{id:'1'}}, {success:true, code:0}, {success:true, code:1, data:{id:'1'}}]) {
    await assert.rejects(submit());
  }
  result = {success:true, code:0, data:{id:'923755075816394753'}};
  for (browser.location.hostname of ['localhost', '127.0.0.1', 'preview.vercel.app']) await submit();
  assert.deepEqual(events, []);
  browser.location.hostname = 'www.vietstrix.com';
  await submit();
  assert.deepEqual(events, [['event', 'generate_lead', {send_to: 'G-QLE41CQ8TP', method:'contact_form', lead_type:'contact', form_language:'vi'}]]);
  browser.location.pathname = '/services/custom-website-design';
  await useCreateContact('custom_website_design_form')();
  assert.equal(events.length, 2);
  assert.equal(events[1][2].lead_type, 'quote');
  assert.equal(events[1][2].form_language, 'en');
  browser.gtag = () => { throw new Error('Tag blocked'); };
  await assert.doesNotReject(submit());
});

test('published detail URLs redirect to the actual language and category only', async () => {
  const blog = {type:'blogs', slug:'scale-up', lang:'vi', category:{slug:'systems'}};
  const project = {type:'project', slug:'example-en', lang:'en'};
  const {getPortfolioPage} = load('libs/seo/portfolio-page.ts', {
    '@/utils/portfolio-seo': load('utils/portfolio-seo.ts'),
    './getPosts': {getPostBySlug: async (slug, lang, type) =>
      [blog, project].find(p => p.slug === slug && p.lang === lang && p.type === type)},
    'next/navigation': {
      notFound() { throw Error('404'); },
      permanentRedirect(url) { throw Error('308 ' + url); },
    },
  });
  assert.equal(await getPortfolioPage('scale-up','vi','blogs','systems'), blog);
  await assert.rejects(getPortfolioPage('scale-up','en','blogs','systems'), {message:'308 /vi/bai-viet/systems/scale-up'});
  await assert.rejects(getPortfolioPage('scale-up','vi','blogs','old'), {message:'308 /vi/bai-viet/systems/scale-up'});
  await assert.rejects(getPortfolioPage('example-en','vi','project'), {message:'308 /projects/example-en'});
  await assert.rejects(getPortfolioPage('unknown','vi','project'), /404/);
  await assert.rejects(getPortfolioPage('[slug]','vi','blogs'), /404/);
});
