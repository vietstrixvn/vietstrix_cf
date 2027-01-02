import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { generatePageMetadata } from '@/constants/appInfos';
import { agents, catalog } from './catalog';
import { AgentMotion } from './motion';
import './studio.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return generatePageMetadata({
    locale,
    path: '/agents',
    title: 'Vietstrix Agents',
    description:
      locale === 'vi'
        ? 'Thử chỉnh ảnh, dựng intro, viết bài và lên kịch bản cùng bốn AI agent của Vietstrix.'
        : 'Try four Vietstrix AI agents for photos, motion graphics, social posts and video scripts.',
  });
}

export default async function Directory({ params }: Props) {
  const vi = (await params).locale === 'vi';
  const data = catalog(vi);

  return (
    <AgentMotion className="vs-ag directory">
      <header className="ag-dir-hero">
        <div className="ag-wrap ag-intro">
          <div>
            <span className="ag-eyebrow">VIETSTRIX / AGENTS</span>
            <h1>
              Vietstrix <em>Agents</em>
            </h1>
          </div>
          <div className="ag-intro-side">
            <p>
              {vi
                ? 'Chọn một công việc để trải nghiệm ngay với dữ liệu mẫu — từ chỉnh ảnh nhiều lớp, dựng intro đến marketing đa kênh và kịch bản F&B.'
                : 'Pick a workflow and try it live with sample data — from layered photo grading and motion intros to multi-channel marketing and F&B scripts.'}
            </p>
            <div className="ag-meta-strip">
              <span>
                <i /> 04 {vi ? 'AGENT MÔ PHỎNG' : 'INTERACTIVE AGENTS'}
              </span>
              <span>
                <i /> {vi ? 'CHẠY THỬ TRỰC TIẾP' : 'LIVE SIMULATION'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <section className="ag-dir-section">
        <div className="ag-wrap">
          <div className="ag-grid">
            {agents.map((id, i) => {
              const item = data[id];
              return (
                <Link key={id} href={`/agents/${id}`} className={`ag-card ${id}`}>
                  <div className="ag-cover">
                    <Image src={`/agents/${id}.webp`} unoptimized fill priority={i < 2} alt="" />
                    <span>
                      {item.index} / {item.category}
                    </span>
                  </div>
                  <div className="ag-card-body">
                    <div className="ag-name">
                      <h2>{item.name}</h2>
                      <ArrowUpRight size={20} />
                    </div>
                    <p>{item.heading}</p>
                    <div className="ag-card-tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ag-dir-end" data-ag-reveal>
        <div className="ag-wrap ag-dir-end-inner">
          <div>
            <span className="ag-eyebrow">
              {vi ? 'TRIỂN KHAI CHO DOANH NGHIỆP' : 'CUSTOM DEPLOYMENT'}
            </span>
            <h2>
              {vi
                ? 'Cần AI Agent riêng tích hợp vào quy trình của bạn?'
                : 'Need a custom AI agent built around your workflow?'}
            </h2>
            <p>
              {vi
                ? 'Vietstrix kết nối AI Agent với CRM, kho dữ liệu và phần mềm vận hành hiện có — kèm cơ chế phân quyền và bước duyệt rõ ràng.'
                : 'Vietstrix connects custom agents to your CRM, knowledge base and operations stack with clear permissions and human approval.'}
            </p>
          </div>
          <div className="ag-dir-actions">
            <Link className="ag-cta ag-cta-light" href="/services/ai-agent-development">
              {vi ? 'Xem dịch vụ AI Agent' : 'Explore AI Agent Service'} <ArrowUpRight size={18} />
            </Link>
            <Link className="ag-cta-ghost" href="/contact-us">
              {vi ? 'Trao đổi dự án' : 'Talk to Vietstrix'} <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </AgentMotion>
  );
}
