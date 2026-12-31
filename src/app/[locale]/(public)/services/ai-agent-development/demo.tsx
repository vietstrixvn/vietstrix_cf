'use client';

import { useState, type ReactNode } from 'react';
import { useMotion } from '@/hooks/useMotion';
import { ArrowUpRight, RotateCcw, Megaphone, Handshake, Headset, Boxes, Bot } from 'lucide-react';

export function ConsoleWindow({children}: {children: ReactNode}) {
  const {ref, active} = useMotion(false, '0px');
  return <div ref={ref} className="va-console" aria-hidden="true" data-visible={active}>{children}</div>;
}

const scenarios = [
  {
    icon: Megaphone, name: 'Marketing',
    vi: ['Marketing', 'Kế hoạch chiến dịch', 'Báo cáo quảng cáo · Tháng 5',
      'Chia ngân sách 20 triệu cho chiến dịch tháng 6 giúp mình.',
      'Tháng 5, mỗi đơn từ tìm kiếm tốn 80.000đ, từ mạng xã hội tốn 120.000đ. Mình đề xuất dành 12 triệu cho tìm kiếm, 5 triệu cho mạng xã hội và 3 triệu để thử nội dung mới.',
      'Nếu chỉ còn 15 triệu thì sao?',
      'Mình sẽ giữ 10 triệu cho tìm kiếm, 4 triệu cho mạng xã hội và 1 triệu để thử hai mẫu quảng cáo. Đây là bản nháp, chưa có khoản chi nào được thực hiện.'],
    en: ['Marketing', 'Campaign planning', 'Ad report · May',
      'Help me allocate $2,000 for our June campaign.',
      'In May, each order cost $8 through search and $12 through social. I suggest $1,200 for search, $500 for social and $300 to test new creative.',
      'What if we only have $1,500?',
      'I’d keep $1,000 for search, $400 for social and $100 to test two ads. This is a draft. No funds have been spent.'],
  },
  {
    icon: Handshake, name: 'Sales',
    vi: ['Bán hàng', 'Ưu tiên khách hàng', 'CRM · Lịch hẹn hôm nay',
      'Sáng nay nên liên hệ với ai trước?',
      'Minh An cần báo giá 20 tài khoản trước 10 giờ. An Phú hẹn gọi lại lúc 11 giờ. Hai khách còn lại chỉ đăng ký nhận tài liệu.',
      'Soạn tin nhắn cho Minh An.',
      '“Chào chị An, em đang chuẩn bị báo giá cho 20 tài khoản. Chị muốn thanh toán theo tháng hay theo năm để em gửi đúng phương án trước 10 giờ ạ?” Bạn có thể sửa trước khi gửi.'],
    en: ['Sales', 'Lead prioritization', 'CRM · Today’s appointments',
      'Who should I contact first this morning?',
      'Minh An needs a quote for 20 seats before 10 am. An Phu requested a call at 11. The other two contacts only requested a brochure.',
      'Draft a message for Minh An.',
      '“Hi An, I’m preparing your quote for 20 seats. Would you prefer monthly or annual billing? I’ll send the estimate before 10 am.” Ready for your review.'],
  },
  {
    icon: Headset, name: 'Support',
    vi: ['CSKH', 'Đổi hàng', 'Đơn #281 · Kho · Chính sách đổi trả',
      'Khách muốn đổi áo xanh cỡ S sang M. Đơn #281 có đổi được không?',
      'Áo được giao 3 ngày trước, vẫn trong hạn đổi 7 ngày. Kho còn 2 áo xanh cỡ M. Cần xác nhận áo còn nguyên tem trước khi nhận đổi.',
      'Hỏi khách về tình trạng áo.',
      '“Chào chị, bên em còn áo xanh cỡ M. Chị cho em xin ảnh tem áo để em kiểm tra và hướng dẫn chị đổi hàng nhé.” Mình chưa giữ hàng hay tạo phiếu đổi.'],
    en: ['Support', 'Product exchange', 'Order #281 · Stock · Exchange policy',
      'Can the customer exchange the blue shirt in order #281 for a medium?',
      'Delivery was 3 days ago, within the 7-day exchange window. Two mediums are available. We still need to check that the tags are attached.',
      'Ask about the tags.',
      '“Hi, we have the blue shirt in medium. Could you send a photo of the tags so we can confirm the exchange?” No stock has been reserved.'],
  },
  {
    icon: Boxes, name: 'Operations',
    vi: ['Vận hành', 'Điều phối đơn hàng', 'Phiếu xuất kho · Lịch lấy hàng',
      'Còn đơn nào có nguy cơ lỡ chuyến lấy hàng lúc 16 giờ?',
      'Có 8 đơn chưa sẵn sàng. Ba đơn giao nhanh đang chờ đóng gói. Năm đơn còn lại thiếu số nhà nên chưa thể in nhãn.',
      'Chia việc cho ca chiều.',
      'Đề xuất giao tổ kho đóng gói 3 đơn nhanh trước 15 giờ 30. Tổ chăm sóc khách hàng xác minh 5 địa chỉ trước 15 giờ 45. Chờ trưởng ca duyệt phân công.'],
    en: ['Operations', 'Dispatch planning', 'Warehouse records · Pickup schedule',
      'Which orders might miss the 4 pm pickup?',
      'Eight orders are at risk. Three express orders need packing. Five are missing street numbers, so labels cannot be printed.',
      'Split the work for the afternoon shift.',
      'Proposed plan for the shift lead to review. Warehouse staff pack 3 express orders by 3:30 pm. Support confirms the 5 addresses by 3:45 pm.'],
  },
];

export function Demo({ lang }: { lang: 'vi' | 'en' }) {
  const [selected, select] = useState(0);
  const [expanded, expand] = useState(false);
  const vi = lang === 'vi';
  const current = scenarios[selected];
  const [label, topic, source, request, reply, question, answer] = current[lang];
  return <div data-reveal className="va-workspace">
    <div className="va-switch">
      {scenarios.map(({icon: Icon, ...scenario}, i) =>
        <button key={i} aria-pressed={i === selected} onClick={() => {
          if (i !== selected) { select(i); expand(false); }
        }}><Icon size={19}/><span>{scenario[lang][0]}<small>{scenario[lang][1]}</small></span></button>)}
    </div>
    <div className="va-chat" key={current.name}>
      <div className="va-topic"><Bot size={24}/><strong>{label} · {topic}</strong>
        <small>{vi ? 'Mô phỏng' : 'Simulation'}</small>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {(expanded ? [request, reply, question, answer] : [request, reply]).map((line,i) =>
          <div key={i} className={i%2 ? 'va-answer' : 'va-request'}>
            <b>{i%2 ? current.name + ' Agent' : vi ? 'Bạn' : 'You'}</b>
            <p>{line}</p>
            {i === 1 && <small>{vi ? 'Dữ liệu mẫu' : 'Sample data'} · {source}</small>}
          </div>)}
      </div>
      <button className="va-follow" aria-expanded={expanded} onClick={event => {
        const button = event.currentTarget;
        expand(!expanded);
        requestAnimationFrame(() => button.scrollIntoView({block: 'nearest'}));
      }}>
        {expanded ? <><RotateCcw size={16}/>{vi ? 'Xem lại từ đầu' : 'Start over'}</> : <>{question}<ArrowUpRight size={18}/></>}
      </button>
    </div>
  </div>;
}
