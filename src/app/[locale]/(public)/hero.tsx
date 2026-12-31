import { ArrowUpRight } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { HeroBackground } from '@/components/animations/hero-background';
import type { PostResponse } from '@/types/portfolio';
import { ExamplesLink, FeaturedProject, WebsiteExample, type FeaturedWork } from './featured-project';
import { SalesPreview, SalesTrigger } from './sales-example';
import { copy, projectImagesBase } from './services/custom-website-design/copy';
import split from '@/components/sections/pixel-split.module.css';
import styles from './intro.module.css';

// Dots keep the hero visible through the edge even after the last step.
const pixelSteps = Array<string>(6).fill('');
[
  '.........5...................5......',
  '...4.2..5...4.....5...3......54....5',
  '3...4.51.4.35.243.5.2..445.2..5.35..',
  '4231.2.43.4.225..1234.5..21353.1524.',
  '02134200125031013.002341151024300152',
].forEach((row, y) => {
  row.split('').forEach((step, x) => {
    if (step !== '.') pixelSteps[Number(step)] += `M${x} ${y}h1v1h-1Z`;
  });
});

function featuredWork(projects: PostResponse[], vi: boolean): FeaturedWork[] {
  const labels: Record<string, [string, string]> = {
    'case-study-phat-trien-nen-tang-web-keng-vietnam': ['Keng Vietnam', vi ? 'Website giới thiệu thương hiệu' : 'Brand website'],
    'case-study-website-com-lanh': ['Cơm Lành', vi ? 'Website giới thiệu sản phẩm gạo' : 'Rice product website'],
    'case-study-website-hoi-dong-anh-em-duc-maria': ['Hội Dòng Anh Em Đức Maria', vi ? 'Website cộng đồng' : 'Community website'],
  };
  return projects.flatMap(({ slug, images, title, category }) => {
    const image = images?.[0]?.url;
    if (!image || !slug) return [];
    const [name, caption] = labels[slug.replace(/-en$/, '')] ?? [title, category?.title || 'Website'];
    return [{ slug, image, name, caption }];
  });
}

export default function HeroSection({ projects = [] }: { projects?: PostResponse[] }) {
  const vi = useLocale() === 'vi';
  const heading = vi ? 'Bạn muốn làm gì?' : 'What do you need?';
  const works = featuredWork(projects, vi);
  // Start with a different project from the hero when possible.
  const slides = [...works.slice(1), ...works.slice(0, 1)];
  if (slides.length < 2) {
    for (const project of copy[vi ? 'vi' : 'en'].projects.items) {
      if (slides.some(item => item.name === project.name)) continue;
      slides.push({ name: project.name, slug: project.slug, locale: project.locale,
        caption: project.industry, image: projectImagesBase + project.image });
    }
  }

  return (
    <div className={styles.homeIntro}>
      <section className={`home-hero ${styles.hero}`}>
        <HeroBackground />
        <svg aria-hidden="true" className={styles.pixels} viewBox="0 0 36 5"
          preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
          <defs>
            <linearGradient id="examples-edge" gradientUnits="userSpaceOnUse" x2="36">
              <stop offset="50%" stopColor="var(--project-bg, white)" />
              <stop offset="50%" stopColor="var(--agent-bg, white)" />
            </linearGradient>
          </defs>
          {pixelSteps.map((path, step) => (
            <path key={step} d={path} style={{ animationRange: `cover ${step * 6}% cover ${step * 6 + 7}%` }} />
          ))}
        </svg>
        <div className={`hero-copy ${styles.intro}`}>
          <div>
            <h1 className="hero-title-main">
              {vi ? <>Website, phần mềm<br />và AI Agent<br />cho doanh nghiệp</>
                : <>Custom websites,<br />software and AI<br />for your business</>}
            </h1>
            <p className={`hero-description ${styles.description}`}>
              {vi ? 'Vietstrix thiết kế website theo yêu cầu và tích hợp AI để đội bán hàng tra cứu đơn, soạn báo giá.'
                : 'Vietstrix builds custom websites and connects AI to your sales tools so your team can look up orders and draft quotes.'}
            </p>
            <div className={`hero-buttons ${styles.actions}`}>
              <div>
                <ExamplesLink>
                  {works.length ? (vi ? 'Xem dự án đã làm' : 'Explore our work') : (vi ? 'Xem dịch vụ' : 'Explore services')}
                </ExamplesLink>
                <Link href={{ pathname: '/contact-us', hash: 'contact-form' }}>
                  {vi ? 'Nhận tư vấn' : 'Talk to us'}
                </Link>
              </div>
              <SalesTrigger />
            </div>
          </div>
          {works.length > 0 && <FeaturedProject items={works} />}
        </div>
      </section>

      <section id="examples" tabIndex={-1} className={`${styles.examples} ${split.split}`} aria-labelledby="examples-heading">
        <div className={styles.heading}>
          <h2 id="examples-heading" aria-label={heading}>
            {Array.from(heading, (letter, i) => letter === ' ' ? letter : <span key={i}>{letter}</span>)}
          </h2>
          <Link href="/projects">{vi ? 'Tất cả dự án' : 'All projects'} <ArrowUpRight size={17} /></Link>
        </div>
        <div className={styles.choices}>
          <WebsiteExample items={slides} />
          <SalesPreview />
        </div>
      </section>
    </div>
  );
}
