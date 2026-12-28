import HeroSection from './hero';
import AboutEditorialSection from '@/components/sections/about-editorial.section';
import { PostResponse } from '@/types/portfolio';
import { MentionResponse } from '@/types/portfolio/post/responses';
import ProjectsSection from '@/components/sections/project.section';
import BlogSection from '@/components/sections/post.section';
import MentionsSection from '@/components/sections/mention.section';
import FAQSection from '@/components/sections/faq.section';
import AgentSection from '@/components/sections/agent.section';
import CTASection from '@/components/sections/cta.section';
import OurValueSection from '@/components/sections/our-value.section';
import ServicesAnimationSection from '@/components/sections/service-c.section';
import PerformentSection from '@/components/sections/starts.section';

interface HomePageProps {
  projects?: PostResponse[];
  posts?: PostResponse[];
  mentions?: MentionResponse[];
}

export default function HomePage({ posts, projects, mentions }: HomePageProps) {
  return (
    <div className="relative bg-white">
      {/* Hero */}
      <HeroSection />

      <AboutEditorialSection />
      <section
        id="services"
        className="relative bg-white"
        style={{ borderRadius: '20px 20px 0 0' }}
      >
        <ServicesAnimationSection />
      </section>

      <AgentSection />
      <section id="our-value" className="relative">
        <OurValueSection />
        <PerformentSection />
      </section>

      <section id="projects" className="relative bg-white">
        <ProjectsSection projects={projects} />
      </section>
      <section id="mentions" className="relative bg-white">
        <MentionsSection mentions={mentions} />
      </section>
      <section id="blog" className="relative bg-white">
        <BlogSection posts={posts} />
      </section>

      <section id="faq" className="relative bg-white">
        <FAQSection />
      </section>

      <section id="cta" className="relative">
        <CTASection />
      </section>
    </div>
  );
}
