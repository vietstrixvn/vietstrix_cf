import './design.css';
import layout from '@/components/sections/pixel-split.module.css';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import {
  Check,
  X,
  ArrowUpRight,
  ArrowDown,
  LayoutTemplate,
  Gauge,
  SearchCheck,
  FolderGit2,
  Mail,
  Phone,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import {
  generatePageMetadata,
  getLocalizedPath,
  siteBaseUrl,
} from '@/constants/appInfos';
import { Link } from '@/i18n/navigation';
import { SectionTag } from '@/components/customs/section-tag.custom';
import { CustomImage } from '@/components/media/image.component';
import { getMentions } from '@/libs/seo/getMentions';
import { generateBreadcrumbJsonLd } from '@/utils/breadcrumb.utils';
import { serializeJsonLd } from '@/utils/portfolio-seo';
import type { MentionResponse } from '@/types/portfolio/post/responses';
import { ServiceMotion } from '../service-motion';
import { WebsiteArtwork } from './artwork';
import { copy, projectImagesBase, type LocaleKey } from './copy';
import { CtaLink } from './cta-link';
import { QuoteForm } from './quote-form';

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 3600;

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'vi' }];
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const key: LocaleKey = locale === 'vi' ? 'vi' : 'en';
  const t = copy[key];

  return generatePageMetadata({
    locale: key,
    path: '/services/custom-website-design',
    title: t.meta.title,
    description: t.meta.description,
    keywords: [...t.meta.keywords],
    ogImage: '/imgs/og/service.png',
  });
}

function CornerMarkers({ light = false }: { light?: boolean }) {
  const tone = light ? 'text-white/40' : 'text-primary-300';
  return (
    <>
      <span aria-hidden className={`pointer-events-none absolute top-2 left-2.5 text-xs ${tone}`}>+</span>
      <span aria-hidden className={`pointer-events-none absolute top-2 right-2.5 text-xs ${tone}`}>+</span>
      <span aria-hidden className={`pointer-events-none absolute bottom-2 left-2.5 text-xs ${tone}`}>+</span>
      <span aria-hidden className={`pointer-events-none absolute bottom-2 right-2.5 text-xs ${tone}`}>+</span>
    </>
  );
}

function DeliverableVisual({
  cardKey,
  cwvTitle,
  cwvMetrics,
  flowSteps,
}: {
  cardKey: string;
  cwvTitle: string;
  cwvMetrics: readonly { label: string; score: string }[];
  flowSteps: readonly string[];
}) {
  if (cardKey === 'figma') {
    return (
      <div className="design-diagram mb-5 rounded-md border border-primary-100 bg-sky-50/70 p-3.5">
        <div className="mb-2.5 flex items-center justify-between text-[11px] font-mono text-main/70">
          <span>FIGMA_FRAMES // 1440px &amp; 390px</span>
          <LayoutTemplate className="h-3.5 w-3.5 text-blue-600" />
        </div>
        <div className="flex items-end gap-3">
          <div className="flex-1 rounded border border-primary-200 bg-white p-2">
            <div className="mb-1.5 h-1.5 w-10 rounded bg-main/80" />
            <div className="grid grid-cols-3 gap-1.5">
              <div className="col-span-2 h-8 rounded bg-sky-100" />
              <div className="h-8 rounded bg-blue-600/20" />
            </div>
          </div>
          <div className="w-14 rounded border border-primary-200 bg-white p-1.5">
            <div className="mb-1 h-1 w-6 rounded bg-main/80" />
            <div className="h-9 rounded bg-sky-100" />
          </div>
        </div>
      </div>
    );
  }

  if (cardKey === 'performance') {
    return (
      <div className="design-diagram mb-5 rounded-md border border-primary-100 bg-sky-50/70 p-3.5">
        <div className="mb-2.5 flex items-center justify-between text-[11px] font-mono text-main/70">
          <span>{cwvTitle}</span>
          <Gauge className="h-3.5 w-3.5 text-blue-600" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {cwvMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded border border-primary-200 bg-white px-2.5 py-2 text-center"
            >
              <div className="font-mono text-base font-bold text-blue-600">
                {metric.score}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-600">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cardKey === 'seo') {
    return (
      <div className="design-diagram mb-5 rounded-md border border-primary-100 bg-sky-50/70 p-3.5">
        <div className="mb-2.5 flex items-center justify-between text-[11px] font-mono text-main/70">
          <span>SCHEMA &amp; TRACKING</span>
          <SearchCheck className="h-3.5 w-3.5 text-blue-600" />
        </div>
        <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
          {['Service JSON-LD', 'FAQPage', 'Hreflang', 'GA4 / GTM'].map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1 rounded border border-primary-200 bg-white px-2 py-1 text-main"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              {chip}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="design-diagram mb-5 rounded-md border border-primary-100 bg-sky-50/70 p-3.5">
      <div className="mb-2.5 flex items-center justify-between text-[11px] font-mono text-main/70">
        <span>HANDOVER_PIPELINE</span>
        <FolderGit2 className="h-3.5 w-3.5 text-blue-600" />
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {flowSteps.map((step, index) => (
          <div
            key={step}
            className="rounded border border-primary-200 bg-white px-1.5 py-2 text-center"
          >
            <span className="block font-mono text-[10px] text-blue-600">
              0{index + 1}
            </span>
            <span className="mt-0.5 block text-[11px] font-semibold text-main leading-tight">
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function WebsiteDesign({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const key: LocaleKey = locale === 'vi' ? 'vi' : 'en';
  const t = copy[key];

  const mentionsData = await getMentions({ pageSize: 4 });
  const rawMentions: MentionResponse[] = Array.isArray(mentionsData?.mentions)
    ? mentionsData.mentions
    : [];
  const mentions = rawMentions
    .filter((item) => Boolean(item && item.name && (item.before || item.after)))
    .slice(0, 4);

  const pageUrl = `${siteBaseUrl}${getLocalizedPath('/services/custom-website-design', key)}`;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t.meta.title,
    description: t.meta.description,
    url: pageUrl,
    inLanguage: key,
    serviceType: key === 'vi' ? 'Thiết kế website theo yêu cầu' : 'Custom Website Design',
    provider: {
      '@type': 'Organization',
      name: 'Vietstrix',
      url: siteBaseUrl,
    },
    areaServed: {
      '@type': 'Place',
      name: 'Global',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.websiteTypes.heading,
      itemListElement: t.websiteTypes.items.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item.title,
          description: item.description,
        },
      })),
    },
  };

  const breadcrumbJsonLd = generateBreadcrumbJsonLd(
    [
      { label: t.breadcrumbs.home, href: getLocalizedPath('/', key) || '/' },
      { label: t.breadcrumbs.services, href: getLocalizedPath('/services', key) },
      {
        label: t.breadcrumbs.current,
        href: getLocalizedPath('/services/custom-website-design', key),
      },
    ],
    siteBaseUrl
  );

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.items.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };

  return (
    <ServiceMotion>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      {/* 1. Hero */}
      <header className={`${layout.split} design-hero relative overflow-hidden`}>
        <div
          aria-hidden="true"
          className="website-design-grid pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-12 pt-26 md:grid-cols-2 md:px-8 md:pb-16 md:pt-32 lg:gap-[7vw] lg:px-10 lg:pb-20 lg:pt-36">
          <div>
            <nav aria-label="Breadcrumb">
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold uppercase tracking-widest text-main hover:underline"
              >
                <span className="text-blue-600">{'///'}</span>
                <span>{t.hero.eyebrow}</span>
              </Link>
            </nav>

            <h1 className="my-4 font-heading text-[clamp(2rem,8.5vw,3.9rem)] font-bold leading-[1.12] tracking-tight sm:my-6 md:text-[4.4vw] lg:text-[clamp(2.7rem,4.3vw,3.9rem)]">
              {t.hero.headlineLine1}{' '}
              <span className="block text-blue-600">{t.hero.headlineHighlight}</span>{' '}
              {t.hero.headlineLine3}
            </h1>

            <p className="mb-6 max-w-xl text-base leading-relaxed text-slate-700 lg:mb-8 lg:text-lg">
              {t.hero.intro}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-6">
              <CtaLink
                href="#quote"
                ctaName="hero_request_quote"
                ctaLocation="custom_website_design_hero"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-main px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 sm:text-base"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </CtaLink>
              <CtaLink
                href="#projects"
                ctaName="hero_view_projects"
                ctaLocation="custom_website_design_hero"
                className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-main hover:text-blue-700 hover:underline sm:text-base"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </CtaLink>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-main/15 pt-5 text-xs sm:text-sm text-slate-700">
              {t.hero.microTrust.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="design-art mx-auto w-full max-w-md lg:max-w-xl">
            <WebsiteArtwork />
          </div>
        </div>
      </header>

      {/* 2. 4-Step Workflow Strip */}
      <section
        id="process"
        className="scroll-mt-24 border-y border-primary-100 bg-white py-10 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              /{t.process.tag}
            </p>
            <h2 className="font-heading text-lg font-bold text-main sm:text-xl">
              {t.process.heading}
            </h2>
          </div>

          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {t.process.steps.map((step) => (
              <li
                key={step.step}
                className="group relative flex flex-col justify-between border border-primary-200 bg-white p-6 transition-colors duration-200 hover:bg-main lg:border-r-0 lg:last:border-r"
              >
                <span aria-hidden className="pointer-events-none absolute top-2 left-2.5 text-xs text-primary-300 transition-colors group-hover:text-white/40">+</span>
                <span aria-hidden className="pointer-events-none absolute top-2 right-2.5 text-xs text-primary-300 transition-colors group-hover:text-white/40">+</span>
                <span aria-hidden className="pointer-events-none absolute bottom-2 left-2.5 text-xs text-primary-300 transition-colors group-hover:text-white/40">+</span>
                <span aria-hidden className="pointer-events-none absolute bottom-2 right-2.5 text-xs text-primary-300 transition-colors group-hover:text-white/40">+</span>

                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-primary-200 font-mono text-sm font-semibold text-main transition-colors group-hover:border-white/30 group-hover:text-white">
                    {step.step}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-main transition-colors group-hover:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors group-hover:text-blue-50">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* 3. Custom vs Template Comparison */}
        <section className="py-14 lg:py-20">
          <div className="max-w-3xl">
            <SectionTag title={t.comparison.tag} />
            <h2 className="font-heading text-balance text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
              {t.comparison.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 lg:text-lg">
              {t.comparison.intro}
            </p>
          </div>

          <div className="design-sequence mt-10 grid gap-6 lg:grid-cols-2 lg:gap-y-0">
            {/* Template column */}
            <div className="border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:grid lg:row-span-6 lg:grid-rows-subgrid">
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <h3 className="font-heading text-lg font-bold text-slate-700 sm:text-xl">
                  {t.comparison.templateTitle}
                </h3>
                <span className="shrink-0 whitespace-nowrap rounded bg-slate-200/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-600">
                  {t.comparison.templateBadge}
                </span>
              </div>
              <ul className="space-y-4 lg:contents">
                {t.comparison.rows.map((row) => (
                  <li key={row.aspect} className="design-row flex items-start gap-3 lg:pt-4 lg:first:pt-0">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-sm font-semibold text-slate-800">
                        {row.aspect}
                      </span>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                        {row.template}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vietstrix Custom column */}
            <div className="relative border border-primary-200 bg-sky-50/40 p-6 sm:p-8 lg:grid lg:row-span-6 lg:grid-rows-subgrid">
              <CornerMarkers />
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-primary-200 pb-4">
                <h3 className="font-heading text-lg font-bold text-main sm:text-xl">
                  {t.comparison.customTitle}
                </h3>
                <span className="shrink-0 whitespace-nowrap rounded bg-main px-2.5 py-1 font-mono text-xs font-medium text-white">
                  {t.comparison.customBadge}
                </span>
              </div>
              <ul className="space-y-4 lg:contents">
                {t.comparison.rows.map((row) => (
                  <li key={row.aspect} className="design-row flex items-start gap-3 lg:pt-4 lg:first:pt-0">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-main text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-sm font-semibold text-main">
                        {row.aspect}
                      </span>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-700">
                        {row.custom}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Website Types + Deliverables Bento */}
        <section className="border-t border-slate-100 py-14 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionTag title={t.websiteTypes.tag} />
              <h2 className="font-heading text-balance text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
                {t.websiteTypes.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-slate-700 lg:col-span-5 lg:text-lg">
              {t.websiteTypes.intro}
            </p>
          </div>

          <div className="design-sequence mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.websiteTypes.items.map((item) => (
              <div
                key={item.code}
                className="group relative flex flex-col justify-between border border-primary-200 bg-white p-6 transition-colors duration-200 hover:bg-main"
              >
                <CornerMarkers light={false} />
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-blue-600 group-hover:text-sky-300">
                    {item.code}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-bold text-main transition-colors group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700 transition-colors group-hover:text-blue-50">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-primary-100 pt-3 font-mono text-xs font-medium text-main group-hover:border-white/20 group-hover:text-sky-200">
                  → {item.highlight}
                </div>
              </div>
            ))}
          </div>

          {/* Deliverables Bento */}
          <div className="mt-16 lg:mt-20">
            <div className="max-w-3xl">
              <SectionTag title={t.deliverables.tag} />
              <h2 className="font-heading text-balance text-3xl font-bold leading-tight md:text-4xl">
                {t.deliverables.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {t.deliverables.intro}
              </p>
            </div>

            <div className="design-sequence mt-8 grid gap-6 md:grid-cols-2">
              {t.deliverables.cards.map((card) => (
                <div
                  key={card.key}
                  className="relative border border-primary-200 bg-white p-6"
                >
                  <CornerMarkers />
                  <DeliverableVisual
                    cardKey={card.key}
                    cwvTitle={t.deliverables.visualLabels.cwvTitle}
                    cwvMetrics={t.deliverables.visualLabels.cwvMetrics}
                    flowSteps={t.deliverables.visualLabels.flowSteps}
                  />
                  <h3 className="font-heading text-xl font-bold text-main">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {card.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Selected Projects */}
        <section
          id="projects"
          className="scroll-mt-24 border-t border-slate-100 py-14 lg:py-20"
        >
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <SectionTag title={t.projects.tag} />
              <h2 className="font-heading text-balance text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
                {t.projects.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {t.projects.intro}
              </p>
            </div>

            <CtaLink
              href="/projects"
              ctaName="projects_view_all"
              ctaLocation="custom_website_design_projects"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start border border-main px-4 py-2.5 text-sm font-semibold text-main transition-colors hover:bg-main hover:text-white md:self-auto"
            >
              <span>{t.projects.viewAll}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </CtaLink>
          </div>

          <div className="design-sequence grid gap-8 md:grid-cols-2">
            {t.projects.items.map((project) => (
              <Link
                key={project.slug}
                locale={project.locale}
                href={{
                  pathname: '/projects/[slug]',
                  params: { slug: project.slug },
                }}
                className="group relative flex flex-col border border-primary-200 bg-white p-4 transition-colors hover:border-main sm:p-5"
              >
                <CornerMarkers />
                <div className="relative aspect-video overflow-hidden rounded bg-slate-100">
                  <Image
                    src={projectImagesBase + project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1280px) 580px, (min-width: 768px) 45vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                      {project.industry}
                    </span>
                    {project.langBadge && (
                      <span className="rounded bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-medium text-main border border-primary-200">
                        {project.langBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-heading text-2xl font-bold text-main group-hover:underline lg:text-3xl">
                    {project.name} <span aria-hidden>↗</span>
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
                    {project.description}
                  </p>

                  <p className="mt-3 text-sm font-medium text-main">
                    {project.outcome}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      {t.projects.viewCaseStudy} →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Indicative Scope Tiers */}
        <section
          id="packages"
          className="scroll-mt-24 border-t border-slate-100 py-14 lg:py-20"
        >
          <div className="max-w-3xl">
            <SectionTag title={t.packages.tag} />
            <h2 className="font-heading text-balance text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
              {t.packages.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 lg:text-lg">
              {t.packages.intro}
            </p>
          </div>

          <div className="design-sequence mt-10 grid gap-6 lg:grid-cols-3">
            {t.packages.items.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between border p-6 sm:p-7 ${
                  pkg.highlighted
                    ? 'border-main bg-main text-white shadow-lg shadow-main/10'
                    : 'border-primary-200 bg-white text-main'
                }`}
              >
                <CornerMarkers light={pkg.highlighted} />
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`whitespace-nowrap shrink-0 rounded px-2.5 py-1 font-mono text-xs font-semibold ${
                        pkg.highlighted
                          ? 'bg-white/15 text-sky-200'
                          : 'border border-primary-200 bg-sky-50 text-blue-700'
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-xs ${
                        pkg.highlighted ? 'text-sky-200' : 'text-slate-600'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{pkg.timeline}</span>
                    </span>
                  </div>

                  <h3
                    className={`mt-4 font-heading text-2xl font-bold ${
                      pkg.highlighted ? 'text-white' : 'text-main'
                    }`}
                  >
                    {pkg.name}
                  </h3>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      pkg.highlighted ? 'text-blue-100' : 'text-slate-600'
                    }`}
                  >
                    {pkg.audience}
                  </p>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-5 ${
                      pkg.highlighted ? 'border-white/20' : 'border-slate-100'
                    }`}
                  >
                    {pkg.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.highlighted ? 'text-sky-300' : 'text-blue-600'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={pkg.highlighted ? 'text-blue-50' : 'text-slate-700'}>
                          {line}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <CtaLink
                  href="#quote"
                  ctaName={`package_${pkg.id}`}
                  ctaLocation="custom_website_design_packages"
                  className={`mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold transition-colors ${
                    pkg.highlighted
                      ? 'bg-white text-main hover:bg-sky-100'
                      : 'bg-main text-white hover:bg-blue-800'
                  }`}
                >
                  <span>{t.packages.cta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </CtaLink>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Conditional CMS Testimonials (Mentions) */}
        {mentions.length > 0 && (
          <section className="py-14 lg:py-20">
            <div className="max-w-3xl">
              <SectionTag title={t.testimonials.tag} />
              <h2 className="font-heading text-balance text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
                {t.testimonials.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {t.testimonials.intro}
              </p>
            </div>

            <div className="design-sequence mt-10 grid gap-6 lg:grid-cols-2">
              {mentions.map((mention) => {
                const hasUrl =
                  typeof mention.url === 'string' &&
                  /^https?:\/\//i.test(mention.url);
                const CardTag = hasUrl ? 'a' : 'div';
                const cardLinkProps = hasUrl
                  ? {
                      href: mention.url,
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    }
                  : {};

                return (
                  <CardTag
                    key={mention.id}
                    {...cardLinkProps}
                    className="group relative flex flex-col justify-between border border-primary-200 bg-white p-6 transition-colors hover:border-main"
                  >
                    <CornerMarkers />
                    <div className="flex items-center gap-3.5 border-b border-dashed border-slate-200 pb-4">
                      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-slate-100 bg-white p-1">
                        {mention.image_media?.url ? (
                          <CustomImage
                            src={mention.image_media.url}
                            alt={mention.name}
                            width={64}
                            height={64}
                            className="object-contain"
                          />
                        ) : (
                          <span className="font-heading text-base font-bold text-main">
                            {mention.name.charAt(0).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate font-heading text-base font-bold text-main group-hover:underline">
                          {mention.name}
                        </h3>
                        {mention.title && (
                          <p className="truncate text-xs text-slate-600">
                            {mention.title}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {mention.before && (
                        <div className="border border-slate-200 bg-slate-50 p-4">
                          <h4 className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {t.testimonials.beforeLabel}
                          </h4>
                          <p className="text-sm italic leading-relaxed text-slate-700">
                            &ldquo;{mention.before}&rdquo;
                          </p>
                        </div>
                      )}
                      {mention.after && (
                        <div className="bg-main p-4 text-white">
                          <h4 className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-300">
                            {t.testimonials.afterLabel}
                          </h4>
                          <p className="text-sm italic leading-relaxed text-blue-50">
                            &ldquo;{mention.after}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>
                  </CardTag>
                );
              })}
            </div>
          </section>
        )}

        {/* 9. Expanded FAQ */}
        <section
          id="faq"
          className="scroll-mt-24 grid gap-8 border-t border-slate-100 py-14 md:grid-cols-[2fr_3fr] md:py-20"
        >
          <div>
            <SectionTag title={t.faq.tag} />
            <h2 className="font-heading text-balance text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
              {t.faq.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              {t.faq.intro}
            </p>
          </div>
          <div>
            {t.faq.items.map(([question, answer]) => (
              <details
                key={question}
                className="group border-b border-main/20 first:border-t"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base sm:text-lg font-semibold text-main transition-colors hover:text-blue-700 group-open:text-blue-700 after:shrink-0 after:text-2xl after:font-normal after:text-blue-600 after:content-['+'] group-open:after:content-['−']">
                  <span>{question}</span>
                </summary>
                <p className="pb-6 text-sm sm:text-base leading-relaxed text-slate-700">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      {/* 10. On-Page Quote Capture */}
      <section
        id="quote"
        className="website-design-dots scroll-mt-24 border-t border-primary-200 bg-sky-50 px-5 py-14 md:px-10 md:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionTag title={t.quote.tag} />
            <h2 className="font-heading text-balance text-3xl font-bold leading-tight text-main md:text-4xl lg:text-5xl">
              {t.quote.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 lg:text-lg">
              {t.quote.intro}
            </p>

            <div className="mt-7 rounded-lg border border-primary-200 bg-white/90 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-main">
                <ShieldCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>{t.quote.checklistTitle}</span>
              </div>
              <ul className="mt-3 space-y-2.5">
                {t.quote.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 space-y-3 border-t border-primary-200 pt-6 text-sm">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-main/70">
                {t.quote.directTitle}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <a
                  href="mailto:contact@vietstrix.com"
                  className="inline-flex items-center gap-2 font-semibold text-main hover:text-blue-700 hover:underline"
                >
                  <Mail className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  <span>contact@vietstrix.com</span>
                </a>
                <a
                  href="tel:+84377783437"
                  className="inline-flex items-center gap-2 font-semibold text-main hover:text-blue-700 hover:underline"
                >
                  <Phone className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  <span>+84 377 783 437</span>
                </a>
              </div>
              <div>
                <CtaLink
                  href="/contact-us"
                  ctaName="quote_section_contact_page"
                  ctaLocation="custom_website_design_quote"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 hover:underline"
                >
                  <span>{t.quote.fullContactLink}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </CtaLink>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm locale={key} />
          </div>
        </div>
      </section>
    </ServiceMotion>
  );
}
