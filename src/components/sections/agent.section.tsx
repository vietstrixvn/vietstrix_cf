'use client';

import { useMotionEnabled } from '@/contexts/motion.context';
import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { ArrowUpRight, ChartColumn, Headphones, Megaphone, Users, Check, Workflow, MessageSquare } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Container } from '../wrappers/container';
import { SectionTag } from '../customs/section-tag.custom';

const examples = [
  {
    icon: Megaphone,
    vi: ['Marketing', 'Lên kế hoạch ra mắt sản phẩm với ngân sách 20 triệu đồng.', 'Đối chiếu chi phí mỗi đơn hàng từ hai chiến dịch trước.', 'Đề xuất 12 triệu cho quảng cáo, 5 triệu cho nội dung và 3 triệu để thử kênh mới.'],
    en: ['Marketing', 'Plan a product launch with a $2,000 budget.', 'Compare the cost per order across the last two campaigns.', 'Allocate $1,200 to ads, $500 to content and $300 to testing a new channel.'],
  },
  {
    icon: Users,
    vi: ['Bán hàng', 'Sáng nay tôi nên gọi khách nào trước?', 'Lọc yêu cầu báo giá trong CRM theo hạn phản hồi và lịch hẹn.', 'Gọi Minh An trước 10 giờ để xác nhận số lượng. Gửi báo giá cho An Phú trước 11 giờ.'],
    en: ['Sales', 'Who should I call first this morning?', 'Sort quote requests in the CRM by deadline and scheduled calls.', 'Call Minh An before 10 am to confirm quantities. Send An Phu a quote by 11 am.'],
  },
  {
    icon: Headphones,
    vi: ['Chăm sóc khách hàng', 'Soạn phản hồi cho khách muốn đổi áo đơn #281.', 'Kiểm tra ngày giao hàng, chính sách đổi trả và tồn kho.', '“Chào chị, bên em còn áo màu xanh cỡ M. Chị muốn đổi tại cửa hàng hay qua chuyển phát ạ?”'],
    en: ['Customer support', 'Draft a reply to a shirt exchange request for order #281.', 'Check the delivery date, exchange policy and inventory.', '“We have the blue shirt in medium. Would you prefer to exchange it in store or by mail?”'],
  },
  {
    icon: ChartColumn,
    vi: ['Vận hành', 'Tổng hợp các đơn cần xử lý trước khi hết ca.', 'So sánh trạng thái tại kho với lịch lấy hàng của đơn vị vận chuyển.', 'Còn 8 đơn cần xử lý. Ưu tiên đóng gói 3 đơn giao nhanh trước 16 giờ và xác nhận địa chỉ cho 5 đơn còn lại.'],
    en: ['Operations', 'Which orders need attention before the shift ends?', 'Compare warehouse records with the courier pickup schedule.', 'Pack 3 express orders before 4 pm and confirm addresses for the remaining 5 orders.'],
  },
];

export default function AgentSection() {
  const vi = useLocale() === 'vi';
  const [index, setIndex] = useState(0);
  const ready = useMotionEnabled();
  useEffect(() => {
    // The desktop service stack adds its pinned scroll distance after hydration.
    if (!ready || location.hash !== '#ai-agents') return;
    const frame = requestAnimationFrame(() => {
      document.getElementById('ai-agents')?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [ready]);
  const lang = vi ? 'vi' : 'en';
  const labels = vi ? ['Yêu cầu', 'AI xử lý', 'Kết quả đề xuất'] : ['Request', 'Agent task', 'Suggested result'];
  return (
    <section id="ai-agents" className="relative scroll-mt-16 bg-white py-14 lg:py-20">
      <Container>
        <SectionTag title="AI Agents" />
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-main leading-tight">
              {vi ? 'AI Agent có thể giúp gì cho đội ngũ của bạn?' : 'What can an AI agent do for your team?'}
            </h2>
            <Link href="/services/ai-agent-development" className="mt-5 inline-flex items-center gap-2 text-main font-semibold underline underline-offset-4">
              {vi ? 'Xem dịch vụ và hội thoại mẫu' : 'Explore the service and sample conversations'} <ArrowUpRight size={18} />
            </Link>
            <div className="mt-7 grid grid-cols-2 lg:grid-cols-1 border-t border-slate-200">
              {examples.map(({ icon: Icon, ...copy }, i) => (
                <button key={i} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}
                  className="cursor-pointer flex gap-3 items-center px-3 py-4 text-left text-sm sm:text-lg font-semibold border-b border-slate-200 text-main hover:bg-sky-50 aria-pressed:bg-main aria-pressed:text-white">
                  <Icon size={20} className="shrink-0" aria-hidden />{copy[lang][0]}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between bg-[#062d60] p-5 sm:p-9 text-white">
            <div className="flex justify-between items-center gap-3 font-mono text-xs uppercase tracking-widest text-sky-200">
              <span>{vi ? 'Ví dụ minh họa' : 'Illustrative example'}</span>
              <span>0{index+1} / 04</span>
            </div>
            <ol key={index} aria-live="polite" className="my-7">
              {[MessageSquare, Workflow, Check].map((Icon, i) => (
                <li key={i} style={{ animationDelay: i * 140 + 'ms' }}
                  className="relative flex gap-4 pb-6 last:pb-0 motion-safe:animate-[agent-step_400ms_ease-out_both]">
                  {i < 2 && <span className="absolute left-4 top-8 bottom-0 border-l border-dashed border-sky-300/50" />}
                  <span className="grid place-items-center size-8 rounded-full bg-sky-200 text-main shrink-0"><Icon size={17} aria-hidden /></span>
                  <div>
                    <h3 className="text-sm text-sky-200 font-medium mb-1">{labels[i]}</h3>
                    <p className="text-base md:text-lg leading-snug">{examples[index][lang][i+1]}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href={{ pathname: '/services/ai-agent-development', hash: 'quote' }}
              className="inline-flex items-center justify-between gap-3 bg-white text-main px-5 py-4 font-bold hover:bg-sky-100">
              {vi ? 'Tư vấn xây dựng AI Agent' : 'Discuss your AI agent'} <ArrowUpRight aria-hidden />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
