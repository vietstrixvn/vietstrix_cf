import './agents.css';
import layout from '@/components/sections/pixel-split.module.css';
import { ServiceMotion } from '../service-motion';
import { ArrowDown, ArrowUpRight, Plus, Check, Mail, Phone } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { generatePageMetadata, getLocalizedPath, siteBaseUrl } from '@/constants/appInfos';
import { generateBreadcrumbJsonLd } from '@/utils/breadcrumb.utils';
import { serializeJsonLd } from '@/utils/portfolio-seo';
import { QuoteForm } from '../custom-website-design/quote-form';
import { ConsoleWindow, Demo } from './demo';

type Props = { params: Promise<{ locale: string }> };
const path = '/services/ai-agent-development';
const meta = {
  vi: {
    title: 'Dịch vụ xây dựng AI Agent theo yêu cầu cho doanh nghiệp',
    description: 'Vietstrix tích hợp AI Agent với CRM và phần mềm quản lý đơn hàng. Xem ví dụ xử lý yêu cầu đổi hàng, cách phân quyền và các khoản phí triển khai.',
  },
  en: {
    title: 'Custom AI Agent Development for Businesses',
    description: 'Vietstrix builds custom AI agents for marketing, sales, support and operations. Explore sample conversations, CRM integration, access controls and project costs.',
  },
};

export async function generateMetadata({params}: Props) {
  const {locale} = await params;
  return generatePageMetadata({locale, path, ...meta[locale === 'vi' ? 'vi' : 'en'], ogImage: '/imgs/og/service.png'});
}

function ConsoleArt({vi}: {vi: boolean}) {
  return <ConsoleWindow>
    <div className="va-bar"><i/>agent.tsx <span>VIETSTRIX / AI</span></div>
    <div className="va-meter">
      {['Context', 'Tools', 'Memory'].map((item,i) =>
        <div key={item}>{item}<span><i style={{width: [85,65,37][i]+'%', animationDelay: i * 160 + 'ms'}}/></span></div>)}
    </div>
    <svg viewBox="0 0 600 280" fill="none">
      <defs>
        <radialGradient id="va-glow">
          <stop stopColor="#028aff" stopOpacity=".85" />
          <stop offset="1" stopColor="#028aff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="va-thread" x2="1" y2="1">
          <stop stopColor="#fff"/><stop offset=".42" stopColor="#52edff"/><stop offset=".77" stopColor="#329aff"/><stop offset="1" stopColor="#c1faff"/>
        </linearGradient>
        <pattern id="va-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r=".8" fill="#abedff" opacity=".28"/>
        </pattern>
      </defs>
      <rect width="600" height="280" fill="url(#va-dots)"/>
      <path stroke="#7edfff" opacity=".3" d="M0 140H600 M300 0V280"/>
      <path stroke="#92e7ff" d="M22 140h12m-6 -6v12M566 140h12m-6 -6v12"/>
      <g className="va-stream" stroke="#94f6ff" strokeWidth="2" strokeLinecap="round">
        <path d="M0 66H116L190 140H260 M600 214H484L410 140H340"/>
        <path d="M0 214H116L190 140H260 M600 66H484L410 140H340"/>
        <path d="M0 140H260 M600 140H340"/>
      </g>
      <ellipse cx="300" cy="140" rx="215" ry="140" fill="url(#va-glow)"/>
      <g className="va-orbit" stroke="url(#va-thread)" strokeWidth="1.25">
        {Array.from({length: 60}, (_,i) =>
          <ellipse key={i} cx="300" cy="140" rx="115" ry={46 + 27 * Math.sin(i * Math.PI / 15)}
            transform={`rotate(${i*3} 300 140)`} strokeDasharray={i%4 ? '1 2' : 'none'}/>)}
      </g>
      <circle className="va-sweep" cx="300" cy="140" r="130" stroke="#78faff" strokeWidth="3" strokeLinecap="round" strokeDasharray="68 340.4"/>
      <circle cx="300" cy="140" r="130" stroke="#94ddff" opacity=".6" strokeDasharray="1 7"/>
    </svg>
    <div className="va-log"><i/> {vi ? 'Mô phỏng' : 'Simulation'} <span>marketing.agent</span><b>▌</b></div>
  </ConsoleWindow>;
}

export default async function AgentPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const vi = locale === 'vi';
  const lang = vi ? 'vi' : 'en';
  const t = meta[lang];
  const cta = vi ? 'Tư vấn AI Agent' : 'Discuss your project';
  const steps = vi ? [
    ['Chọn việc cần làm', 'Cùng đội ngũ của bạn xem một số yêu cầu thực tế, xác định đầu vào, kết quả mong muốn và trường hợp cần chuyển cho nhân viên.'],
    ['Kết nối dữ liệu', 'Vietstrix cấu hình mô hình AI, hướng dẫn nghiệp vụ và kết nối nguồn được phép dùng như CRM, kho tài liệu hoặc phần mềm quản lý đơn hàng.'],
    ['Thử trên tình huống khó', 'Chạy thử với dữ liệu đã ẩn thông tin cá nhân. Kiểm tra cả tình huống thiếu dữ liệu, trùng đơn, chính sách mâu thuẫn và yêu cầu vượt quyền.'],
    ['Bàn giao và theo dõi', 'Bàn giao cấu hình, hướng dẫn vận hành và bộ tình huống kiểm thử. Theo dõi thời gian xử lý, tỷ lệ cần sửa và chi phí mỗi tác vụ để điều chỉnh.'],
  ] : [
    ['Choose a task', 'Review real requests with your team. Define inputs, expected outcomes and the situations that require a human handoff.'],
    ['Connect your data', 'We configure the AI model and business rules, then connect approved sources such as your CRM, document library or order management system.'],
    ['Test the edge cases', 'Use anonymized examples to test missing records, duplicate orders, conflicting policies and requests outside the agent’s permissions.'],
    ['Hand over and monitor', 'Receive the configuration, operating instructions and test cases. Track handling time, edits and cost per task to guide future changes.'],
  ];
  const faq = vi ? [
    ['AI Agent khác chatbot như thế nào?', 'Chatbot là giao diện trò chuyện. AI Agent có thể dùng công cụ để thực hiện nhiều bước, chẳng hạn tra đơn, đối chiếu chính sách rồi soạn phản hồi. Bạn có thể dùng agent ngay trong chatbot hiện có nếu hệ thống hỗ trợ tích hợp.'],
    ['Tôi có cần huấn luyện mô hình AI riêng không?', 'Thông thường bạn có thể bắt đầu với một mô hình có sẵn. Vietstrix cấu hình hướng dẫn, nguồn tra cứu và quyền gọi công cụ theo nghiệp vụ của bạn.'],
    ['Có thể tích hợp AI vào CRM hiện tại của doanh nghiệp không?', 'Vietstrix kiểm tra API của CRM, cách xác thực và quyền đọc, ghi của từng tài khoản. Ví dụ, bạn có thể cho phép AI Agent đọc lịch sử mua hàng và soạn phản hồi nhưng chỉ nhân viên mới được cập nhật hồ sơ khách hàng. Nếu CRM chưa có API, hai bên có thể thử trên tệp dữ liệu mẫu trước khi chọn cách đồng bộ.'],
    ['Ai được xem dữ liệu và duyệt hành động?', 'Bạn xác định nguồn, trường dữ liệu và thao tác được phép. Trước khi dùng dữ liệu thật, hai bên thống nhất dữ liệu gửi tới nhà cung cấp mô hình, thời gian lưu và các bước cần duyệt như gửi email, đổi đơn hoặc chi ngân sách.'],
    ['Chi phí xây dựng AI Agent gồm những khoản nào?', 'Vietstrix báo riêng phí triển khai ban đầu và phí vận hành. Phí ban đầu gồm khảo sát quy trình, chuẩn hóa dữ liệu, kết nối phần mềm và kiểm thử. Chi phí hằng tháng phụ thuộc vào số lượt xử lý, mô hình AI, hạ tầng và mức hỗ trợ bạn cần.'],
    ['Mất bao lâu để đưa AI Agent vào sử dụng?', 'Thời gian phụ thuộc vào dữ liệu và số hệ thống cần kết nối. Ví dụ, nếu mỗi kho dùng một mã khác nhau cho cùng một sản phẩm, hai bên cần đối chiếu mã trước khi thử tính năng tra tồn kho. Sau khảo sát, Vietstrix đề xuất lịch chạy thử, kiểm tra kết quả và bàn giao.'],
    ['Tôi cần chuẩn bị gì khi thuê Vietstrix xây dựng AI Agent?', 'Hãy chọn một việc lặp lại, ước tính số lượt mỗi tháng và chuẩn bị vài ví dụ đã ẩn thông tin cá nhân. Bạn chưa cần cấp quyền hệ thống hoặc gửi dữ liệu khách hàng.'],
  ] : [
    ['How is an AI agent different from a chatbot?', 'A chatbot is a conversation interface. An agent can use tools to look up an order, check the exchange policy and draft a reply. It can work inside your existing chatbot if integrations are supported.'],
    ['Do I need to train my own AI model?', 'Most teams can start with an existing model. We configure instructions, retrieval sources and tool permissions around your business rules.'],
    ['Can you integrate our current software?', 'We assess each API, authentication method and read or write permission. If an API is unavailable, we can test with a sample export and assess synchronization separately.'],
    ['Who controls data access and approvals?', 'You choose the sources, fields and actions. Before using real data, we agree what goes to the model provider, retention periods and which actions need review, such as sending emails, editing orders or spending funds.'],
    ['What determines project cost and timing?', 'The scope depends on workflows, data quality, integrations and testing. After discovery, we propose a schedule and separate the initial development fee from ongoing model usage, hosting and support costs.'],
    ['What should we bring to a consultation?', 'Choose one recurring task, estimate monthly volume and prepare a few anonymized examples. You can start without sharing customer data or system credentials.'],
  ];
  const schema = [
    {'@context':'https://schema.org','@type':'Service',name:t.title,description:t.description,
      url:siteBaseUrl+getLocalizedPath(path,lang),provider:{'@type':'Organization',name:'Vietstrix',url:siteBaseUrl}},
    generateBreadcrumbJsonLd([
      {label:'Vietstrix',href:getLocalizedPath('/',lang)||'/'},
      {label:vi?'Dịch vụ':'Services',href:getLocalizedPath('/services',lang)},
      {label:'AI Agents',href:getLocalizedPath(path,lang)},
    ],siteBaseUrl),
    {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(([name,text]) =>
      ({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
  ];
  return <ServiceMotion className="va"><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}}/>
    <header className={`${layout.split} va-banner`}> <div className="va-wrap va-hero">
      <div>
        <div data-reveal className="va-label"><Link href="/services">{vi?'Dịch vụ':'Services'}</Link> / AI Agents</div>
        <h1>{vi ? <>Xây dựng <em>AI Agent</em> cho doanh nghiệp</> : <>Custom <em>AI agents</em> for your business</>}</h1>
        <p>{vi ? 'Vietstrix kết nối AI với dữ liệu và phần mềm bạn đang dùng để tra cứu đơn hàng, soạn báo giá và lập kế hoạch marketing. Bạn quyết định bước nào cần người duyệt.' : 'Vietstrix connects AI to your data and tools to check orders, draft quotes and plan campaigns. You choose which steps need approval.'}</p>
        <div data-reveal className="va-actions">
          <a className="va-cta" href="#quote">{cta}<ArrowDown size={18}/></a>
          <a href="#demo">{vi?'Xem hội thoại':'See examples'} <ArrowDown size={17}/></a>
        </div>
      </div>
      <ConsoleArt vi={vi}/>
    </div></header>
    <section id="demo" className="va-tint">
      <div className="va-wrap va-block">
        <div data-reveal className="va-label">01 / {vi?'Hội thoại mẫu':'Sample conversations'}</div>
        <h2>{vi?'Bạn muốn giao việc gì cho AI Agent?':'What would you ask an AI agent to do?'}</h2>
        <p>{vi?'Chọn một bộ phận rồi thử câu hỏi tiếp theo. Các ví dụ dùng dữ liệu giả lập và không thực hiện thao tác thật.':'Choose a team and try a follow-up question. These simulations use sample data and take no real actions.'}</p>
        <Demo lang={lang}/>
        <div data-reveal className="va-actions">
          <a className="va-cta" href="#quote">{vi ? 'Tư vấn cho quy trình của bạn' : 'Discuss your workflow'} <ArrowDown size={18}/></a>
        </div>
      </div>
    </section>
    <section className="va-wrap va-block va-split">
      <div>
        <div data-reveal className="va-label">02 / Vietstrix</div>
        <h2>{vi?'Dịch vụ phát triển AI Agent theo yêu cầu':'What does Vietstrix build?'}</h2>
        <p>{vi?'Đội ngũ Vietstrix tại TP.HCM xây dựng AI Agent theo quy trình của doanh nghiệp. Ví dụ, khi khách muốn đổi cỡ áo, AI Agent có thể tra đơn, kiểm tra hạn đổi và xem kho còn cỡ khách cần hay không. Nhân viên xem lại câu trả lời do AI soạn trước khi gửi cho khách.':'Vietstrix is a software team based in Ho Chi Minh City. We build custom websites, applications and AI agents, from the interface your staff use to the integrations behind it.'}</p>
        <Link href="/about-us">{vi?'Tìm hiểu về Vietstrix':'About Vietstrix'} <ArrowUpRight size={18}/></Link>
      </div>
      <ol className="design-sequence">{steps.map(([name,description],i)=><li key={name}><span>0{i+1}</span><div><h3>{name}</h3><p>{description}</p></div></li>)}</ol>
    </section>
    <section className="va-wrap va-block va-split va-faq">
      <div><div data-reveal className="va-label">03 / FAQ</div><h2>{vi?'Trước khi triển khai':'Before you start'}</h2></div>
      <div>{faq.map(([q,a])=><details key={q}><summary>{q}<Plus size={19}/></summary><p>{a}</p></details>)}</div>
    </section>
    <section className="va-end">
      <div className="va-wrap va-block va-contact">
        <div>
          <div data-reveal className="va-label">04 / {vi ? 'Tư vấn và báo giá' : 'Consultation and quote'}</div>
          <h2>{vi ? 'Bạn muốn AI Agent hỗ trợ việc gì?' : 'What would you like your agent to handle?'}</h2>
          <p>{vi ? 'Để nhận báo giá, hãy mô tả công việc, phần mềm bạn đang dùng và số yêu cầu mỗi tháng. Ví dụ, “Đội bán hàng soạn khoảng 200 báo giá mỗi tháng. Tôi muốn AI lấy dữ liệu từ CRM và soạn bản nháp để nhân viên duyệt.”' : 'Tell Vietstrix about a recurring task. We’ll review it with you to scope the work and estimate costs.'}</p>
          <h3>{vi ? 'Nội dung buổi tư vấn' : 'What we’ll cover'}</h3>
          <ul>
            {(vi ? [
              'Bước nào AI có thể làm, bước nào cần bạn duyệt',
              'Nguồn dữ liệu và phần mềm cần kết nối',
              'Thời gian, phí triển khai và chi phí vận hành',
            ] : [
              'Tasks to automate and steps that need approval',
              'Data sources and software integrations',
              'Timeline, setup fees and ongoing costs',
            ]).map(item => <li data-reveal key={item}><Check size={18} aria-hidden/>{item}</li>)}
          </ul>
          <div className="va-direct">
            <a href="mailto:contact@vietstrix.com"><Mail size={18}/>contact@vietstrix.com</a>
            <a href="tel:+84377783437"><Phone size={18}/>+84 377 783 437</a>
          </div>
          <Link href="/contact-us">{vi ? 'Trang liên hệ' : 'Contact page'} <ArrowUpRight size={16}/></Link>
        </div>
        <div data-reveal id="quote">
          <QuoteForm locale={lang} aiAgent />
        </div>
      </div>
    </section>
  </main></ServiceMotion>;
}
