import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { HeroBackground } from '@/components/animations/hero-background';
import type { PostResponse } from '@/types/portfolio';
import { FeaturedProject, type FeaturedWork } from './featured-project';
import { SalesExample, SalesTrigger } from './sales-example';
import styles from './intro.module.css';

const website = '/services/custom-website-design';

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
  const works = featuredWork(projects, vi);
  const example = works.slice(1).find(work => work.name === 'Cơm Lành') ?? works[1] ?? works[0];
  const projectLink = example
    ? { pathname: '/projects/[slug]' as const, params: { slug: example.slug } }
    : website;
  const projectLabel = example
    ? (vi ? 'Xem dự án ' : 'Explore ') + example.name
    : (vi ? 'Xem dịch vụ website' : 'Explore web design');

  return (
    <>
      <section className={`home-hero ${styles.hero}`}>
        <HeroBackground />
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
                <a href="#examples">
                  {works.length ? (vi ? 'Xem dự án đã làm' : 'Explore our work') : (vi ? 'Xem dịch vụ' : 'Explore services')}
                  <ArrowDown size={19} aria-hidden />
                </a>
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

      <section id="examples" className={styles.examples} aria-labelledby="examples-heading">
        <div className={styles.heading}>
          <h2 id="examples-heading">{vi ? 'Bạn muốn làm gì?' : 'What do you need?'}</h2>
          <Link href="/projects">{vi ? 'Tất cả dự án' : 'All projects'} <ArrowUpRight size={17} /></Link>
        </div>
        <div className={styles.choices}>
          <article>
            <div>
              <span className={styles.label}>01 / Website</span>
              <h3>{vi ? 'Giới thiệu sản phẩm trên web' : 'Showcase your work online'}</h3>
            </div>
            <Link className={styles.frame} href={projectLink} prefetch={false} aria-label={projectLabel}>
              <Image src={example?.image || '/imgs/og/service.png'} width={920} height={518} alt=""
                sizes="(max-width: 759px) 90vw, (min-width: 1650px) 700px, 43vw" />
            </Link>
            <div className={styles.links}>
              <Link href={projectLink} prefetch={false}>{projectLabel} <ArrowUpRight size={17} /></Link>
              {example && <Link href={website}>{vi ? 'Dịch vụ website' : 'Web design'} <ArrowRight size={16} /></Link>}
            </div>
          </article>
          <article>
            <div>
              <span className={styles.label}>02 / AI Agent</span>
              <h3>{vi ? 'Hỗ trợ đội bán hàng' : 'Help your sales team'}</h3>
            </div>
            <SalesExample />
            <div className={styles.links}>
              <SalesTrigger followUp />
              <Link href="/services/ai-agent-development">{vi ? 'Dịch vụ AI Agent' : 'AI services'} <ArrowRight size={16} /></Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
