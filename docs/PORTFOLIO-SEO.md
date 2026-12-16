# Portfolio SEO integration

The public site supports optional metadata and resolved seo fields from Vietstrix BE. Missing fields retain the existing article title/content/image and localized URL. No old article data needs to be rewritten.

- Article/project metadata controls the title, description, canonical, Open Graph/Twitter image and robots directives.
- Category pages use category metadata. Tag metadata is supported by BE/dashboard; this change does not add tag landing pages.
- Optional summary is visible on article/project pages and included in JSON-LD. Blogs use BlogPosting; projects use CreativeWork. JSON-LD is escaped before embedding in script elements.
- Sitemap uses category.slug and created_at/updated_at. Pages marked noindex or canonicalized elsewhere are omitted. Detail caches share the posts revalidation tag.
- No AI service or runtime dependency was added. These fields do not guarantee rankings or AI citations.

## Deployment prerequisites

1. Apply BE's additive 029_portfolio_metadata.sql migration transactionally before enabling metadata writes. Existing customer property schemas are unchanged.
2. Set the real NEXT_PUBLIC_BASE_URL and NEXT_PUBLIC_SITE_URL for the target environment. Local smoke artifacts used an isolated snapshot API and must not be deployed.
3. Configure server-only ADMIN_TOKEN if the API gateway requires it. The published hardcoded fallback was removed. Rotate the old exposed token in coordination with the gateway; no production token/config was changed here.
4. Keep the existing dashboard/public revalidation protocol configured with a separate secret. The revalidation route now rejects missing server configuration. Never reuse ADMIN_TOKEN as a public revalidation value.
5. Deploy with the matching backend and check an old EN/VI blog, project, category, saved metadata, sitemap and lead-read permissions. No Cloudflare deploy or adapter/runtime migration was performed.

## Checks

Run `pnpm test:seo` for the Node tests. Optional VIETSTRIX_PORTFOLIO_FIXTURE points at an ignored local read-only content snapshot; never commit that snapshot. Tests also load the repository's date helper suite, converted to node:test so missing Jest globals no longer block TypeScript/build.

TypeScript and production Next build passed. An isolated snapshot-backed HTTP smoke test checked rendered metadata, visible summary, cache revalidation and sitemap filtering, plus legacy VI blog/EN project URLs. The new helper passes ESLint; the wider legacy source still has explicit-any/JSX-in-try-catch lint errors under the corrected Next 16 flat configuration.

The full cross-repository migration and compatibility handoff is in vietstrix_be/docs/architecture/portfolio-seo.md.
