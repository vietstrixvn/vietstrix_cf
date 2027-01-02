import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Layers3, ScanLine, Type, Plus } from 'lucide-react';
import { generatePageMetadata } from '@/constants/appInfos';
import { Link } from '@/i18n/navigation';
import split from '@/components/sections/pixel-split.module.css';
import { agents, catalog, type Agent } from '../catalog';
import { Photo, Vixi, Keng } from '../demos';
import { AgentRun } from '../run';
import { Screens } from '../screens';
import { AgentMotion, AgentSubnav } from '../motion';
import '../studio.css';
import '../product.css';

type Props = { params: Promise<{ agent: string; locale: string }> };

async function details({ params }: Props) {
  const { agent, locale } = await params;
  const id = agents.find((key) => key === agent);
  if (!id) notFound();
  const vi = locale === 'vi';
  const data = catalog(vi);
  return { id, locale, vi, data, product: data[id] };
}

export async function generateMetadata(props: Props) {
  const { product, locale, id } = await details(props);
  return generatePageMetadata({
    locale,
    path: '/agents/' + id,
    title: product.name + ' · ' + product.category,
    description: product.text,
  });
}

function PhotoPage({ vi }: { vi: boolean }) {
  return (
    <>
      <section className={`${split.split} ag-hero-band`}>
        <div className="ag-wrap ag-hero-grid">
          <div className="ag-copy">
            <span className="ag-eyebrow">01 · Vietstrix Photo</span>
            <h1>{vi ? 'Chỉnh từng lớp, giữ từng chi tiết.' : 'Edit in layers. Keep the details.'}</h1>
            <p>
              {vi
                ? 'Nhập tông màu và tiêu đề cho ảnh chân dung. Xem agent chỉnh từng lớp, rồi bật tắt chúng để so sánh.'
                : 'Describe a color grade and title. Watch each layer appear, then toggle individual edits to compare.'}
            </p>
            <a href="#try" className="ag-cta">
              {vi ? 'Thử chỉnh ảnh' : 'Try color grading'} <ArrowDown size={18} />
            </a>
          </div>
          <AgentRun id="photo" vi={vi} />
        </div>
      </section>

      <section className="ag-section">
        <div className="ag-wrap ag-photo-tools">
          <small>{vi ? '01 / QUY TRÌNH LỚP' : '01 / LAYERED WORKFLOW'}</small>
          <h2>{vi ? 'Một file cho nhiều lần duyệt.' : 'One file through every review.'}</h2>
          <div>
            {[Layers3, ScanLine, Type].map((Icon, i) => (
              <article key={i}>
                <Icon />
                <h3>
                  {
                    (vi
                      ? ['Tách từng thay đổi', 'Chọn đúng vùng cần sửa', 'Đổi chữ cho từng phiên bản']
                      : ['Separate each edit', 'Target one area', 'Adapt the headline'])[i]
                  }
                </h3>
                <p>
                  {
                    (vi
                      ? [
                          'Đặt phần chỉnh sáng và màu trên các lớp riêng. Khi khách muốn bớt ấm, bạn chỉ cần chỉnh lại lớp màu.',
                          'Dùng mặt nạ để làm dịu hậu cảnh mà vẫn giữ màu da. Sửa đường biên của mặt nạ nếu còn sót tóc hoặc viền áo.',
                          'Giữ chữ tách khỏi ảnh nền để thay tiêu đề, đổi kiểu chữ và căn lại bố cục cho từng chiến dịch.',
                        ]
                      : [
                          'Keep light and color on separate adjustment layers. When a client asks for less warmth, revisit just the color layer.',
                          'Use a mask to soften the background while preserving skin tones. Refine the border around hair and clothing.',
                          'Keep type separate from the background. Swap headlines, change fonts and realign the layout for each campaign.',
                        ])[i]
                  }
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ag-section ag-section-tint" id="try">
        <div className="ag-wrap ag-lab">
          <Photo vi={vi} />
          <div data-ag-reveal>
            <small>{vi ? '02 / BÀI THỬ · CHÂN DUNG' : '02 / TRY IT · PORTRAIT'}</small>
            <h2>{vi ? 'Nắng ấm hay đen trắng?' : 'Warm light or monochrome?'}</h2>
            <p>{catalog(vi).photo.text}</p>
            <blockquote>
              {vi
                ? 'Vietstrix kết nối agent với đúng dự án, lưu các quyết định về màu và ghi lại bước tiếp theo để nhóm tiếp tục ở lần mở sau.'
                : 'Vietstrix connects the agent to the right project and records color decisions and next steps for the next session.'}
            </blockquote>
            <small>
              {vi
                ? 'Công cụ nền · PhotoCraft của đội ngũ ArtCraft. Vietstrix thực hiện phần tích hợp độc lập.'
                : 'Based on PhotoCraft by the ArtCraft team. Independent integration by Vietstrix.'}
            </small>
          </div>
        </div>
      </section>
    </>
  );
}

function EffectPage({ vi }: { vi: boolean }) {
  return (
    <>
      <section className="ag-cinema">
        <div className="ag-wrap">
          <span className="ag-eyebrow">02 · Vietstrix Effect</span>
          <h1>{vi ? 'Chuyển động theo nhịp thương hiệu.' : 'Motion in your brand’s rhythm.'}</h1>
          <p>
            {vi
              ? 'Từ logo tĩnh đến đoạn mở đầu 10 giây. Agent dựng các lớp và keyframe để bạn tinh chỉnh nhịp xuất hiện, hiệu ứng và bản xuất.'
              : 'Turn a still logo into a ten-second opener. An agent sets up layers and keyframes so you can refine timing, effects and delivery.'}
          </p>
          <AgentRun id="effect" vi={vi} />
        </div>
      </section>

      <section className="ag-section ag-section-tint">
        <div className="ag-wrap ag-integration" data-ag-reveal>
          <h2>{vi ? 'Một lần thiết lập, nhiều bản intro.' : 'Set up once, reuse the sequence.'}</h2>
          <p>
            {vi
              ? 'Vietstrix kết nối agent với công cụ dựng và chuẩn bị chuỗi lệnh cho logo, chữ và thời điểm xuất hiện. Khi đổi chiến dịch, nhóm có thể dùng lại bố cục và thay nội dung trong dự án.'
              : 'Vietstrix connects the agent to the motion editor and prepares commands for the logo, titles and timing. Reuse the composition with new campaign assets.'}
          </p>
          <p>
            {vi
              ? 'Demo ghép các đoạn từ clip Vietstrix có sẵn. Đổi màu, thời lượng hoặc chữ kết rồi phát bản dựng.'
              : 'This simulation assembles segments of a prerecorded Vietstrix clip. Change its color, length or closing title, then play the edit.'}
          </p>
          <small>
            {vi
              ? 'Công cụ nền · EffectCraft của đội ngũ ArtCraft. Vietstrix thực hiện phần tích hợp độc lập.'
              : 'Based on EffectCraft by the ArtCraft team. Independent integration by Vietstrix.'}
          </small>
        </div>
      </section>

      <section className="ag-section">
        <div className="ag-wrap ag-formats">
          <small>{vi ? '02 / ĐỊNH DẠNG XUẤT' : '02 / DELIVERY FORMATS'}</small>
          <h2>{vi ? 'Chọn đầu ra theo nơi dùng.' : 'Choose the right delivery format.'}</h2>
          {[
            [
              '.ecproj',
              vi
                ? 'Giữ lớp và keyframe để tiếp tục dựng hoặc giao cho agent chỉnh sửa.'
                : 'Keep layers and keyframes for another edit by you or your agent.',
            ],
            [
              'H.264',
              vi
                ? 'Gửi khách xem intro hoặc ghép vào video đăng mạng xã hội.'
                : 'Send a review copy or include the intro in a social video.',
            ],
            [
              'Lottie',
              vi
                ? 'Đưa chuyển động vector tương thích lên website và ứng dụng.'
                : 'Ship compatible vector motion to a website or app.',
            ],
          ].map(([format, text]) => (
            <div key={format}>
              <b>{format}</b>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function VixiPage({ vi }: { vi: boolean }) {
  return (
    <>
      <section className={`${split.split} ag-hero-band`}>
        <div className="ag-wrap ag-hero-grid">
          <div className="ag-copy">
            <div className="ag-persona">
              <Image unoptimized src="/agents/vixi.webp" width={76} height={95} alt="Vixi" priority />
              <span>
                Vixi
                <small>03 · Vietstrix Marketing</small>
              </span>
            </div>
            <h1>{vi ? 'Một bài đăng qua bảy vai trò.' : 'Seven roles behind one post.'}</h1>
            <p>
              {vi
                ? 'Nhập chủ đề và kênh đăng. Theo dõi Vixi lên ý tưởng, viết bài và chuẩn bị phản hồi. Khi chạy xong, chọn từng vai trò để xem kết quả.'
                : 'Choose a topic and channel. Follow Vixi from research to copy and replies, then inspect each role’s output.'}
            </p>
            <a className="ag-cta" href="#try">
              {vi ? 'Thử viết theo kênh' : 'Try a channel draft'} <ArrowDown size={17} />
            </a>
          </div>
          <AgentRun id="vixi" vi={vi} />
        </div>
      </section>

      <section className="ag-section">
        <div className="ag-wrap ag-campaign">
          <Screens
            vi={vi}
            items={[
              [
                'workforce',
                'AI Workforce',
                vi
                  ? 'Bảng AI Workforce từ Vietstrix Marketing, hiển thị dữ liệu chiến dịch mẫu.'
                  : 'The Vietstrix Marketing AI Workforce panel with sample campaign data.',
              ],
            ]}
          />
          <div data-ag-reveal>
            <small>01 / Vietstrix Marketing</small>
            <h2>{vi ? 'Biết bài nào đang chờ bạn.' : 'See what needs your review.'}</h2>
            <h3>{vi ? 'Theo dõi từng chiến dịch' : 'Track each campaign'}</h3>
            <p>
              {vi
                ? 'Chọn thương hiệu và kênh đăng. Bảng công việc cho biết bước nào đã xong, bước nào đang chạy và nội dung từng vai trò bàn giao.'
                : 'Choose the brand and channel. Check completed work, active steps and the output of each role.'}
            </p>
            <h3>{vi ? 'Duyệt nội dung trước khi đăng' : 'Review before publishing'}</h3>
            <p>
              {vi
                ? 'Mở bản đã biên tập trong lịch đăng của kênh đã kết nối. Kiểm tra lời kêu gọi hành động và liên kết theo dõi trước khi đặt lịch.'
                : 'Open the edited draft in the connected channel’s calendar. Check the call to action and tracking link before scheduling.'}
            </p>
            <h3>{vi ? 'Ghi lại phản hồi' : 'Keep feedback with the post'}</h3>
            <p>
              {vi
                ? 'Lưu câu hỏi của độc giả và số lượt truy cập theo bài để có dữ liệu cho vòng nội dung tiếp theo.'
                : 'Save reader questions and visits alongside the post to guide the next campaign.'}
            </p>
          </div>
        </div>
      </section>

      <section id="try" className="ag-section ag-section-tint">
        <div className="ag-wrap ag-lab">
          <div data-ag-reveal>
            <small>02 / Threads · Instagram · LinkedIn</small>
            <h2>{catalog(vi).vixi.heading}</h2>
            <p>{catalog(vi).vixi.text}</p>
            <p>
              {vi
                ? 'Bản thử ghép chủ đề vào mẫu có sẵn. Bấm Soạn lại sẽ thay cả ba bản nháp.'
                : 'This demo uses templates. Rewrite replaces all three drafts.'}
            </p>
          </div>
          <Vixi vi={vi} />
        </div>
      </section>
    </>
  );
}

function KengPage({ vi }: { vi: boolean }) {
  return (
    <>
      <section className={`${split.split} ag-hero-band`}>
        <div className="ag-wrap ag-hero-grid">
          <div className="ag-copy">
            <span className="ag-eyebrow">04 · KENG × Vietstrix</span>
            <h1>{vi ? 'Từ brief của quán đến buổi quay.' : 'From café brief to shoot day.'}</h1>
            <p>
              {vi
                ? 'Tập hợp thông tin từng thương hiệu, tìm góc kể và duyệt kịch bản ngay trong dự án. Đội quay nhận được câu mở đầu, lời thoại và thứ tự từng cảnh.'
                : 'Keep brand notes, research and script approval in one project. Hand the crew an opening line, voiceover and shot order.'}
            </p>
            <a className="ag-cta" href="#try">
              {vi ? 'Xem kịch bản 15 giây' : 'View a 15-second script'} <ArrowDown size={18} />
            </a>
          </div>
          <AgentRun id="keng" vi={vi} />
        </div>
      </section>

      <section className="ag-section">
        <div className="ag-wrap ag-brief">
          <small>01 / KENG · CONTENT WORKFLOW</small>
          <h2>{vi ? 'Mỗi quán một hồ sơ nội dung.' : 'A content workspace for each brand.'}</h2>
          <p>
            {vi
              ? 'Xem quy trình trong app KENG qua dự án mẫu về cơm trưa văn phòng. Chọn từng bước để xem nhóm chuẩn bị gì trước khi bấm máy.'
              : 'Explore the KENG app through a lunch campaign. Select a stage to see what the team prepares before filming.'}
          </p>
          <Screens
            vi={vi}
            items={[
              [
                'keng-68',
                vi ? '01 · Nghiên cứu' : '01 · Research',
                vi
                  ? 'Lọc theo ngành hàng, loại hình và nền tảng. Lưu bài tham khảo cùng nguồn để nhóm xem lại khi chọn ý tưởng.'
                  : 'Filter by category, business type and platform. Save references with their sources for the team to revisit.',
              ],
              [
                'keng-121',
                vi ? '02 · Lên ý tưởng' : '02 · Plan',
                vi
                  ? 'Từ brief của quán, chốt đối tượng xem và ba ý chính. Kiểm tra món, giá và ưu đãi trước khi viết lời thoại.'
                  : 'Define the audience and three key points from the brief. Confirm the menu, price and offer before writing.',
              ],
              [
                'keng-125',
                vi ? '03 · Viết kịch bản' : '03 · Draft',
                vi
                  ? 'Tách câu mở đầu, mốc thời gian, cảnh quay và caption để người quay và người viết cùng theo dõi.'
                  : 'Separate the opening line, timestamps, shots and caption so the crew and copywriter share one plan.',
              ],
              [
                'keng-136',
                vi ? '04 · Duyệt bài' : '04 · Approve',
                vi
                  ? 'So bản chỉnh sửa với brief và kết quả kiểm tra. Giữ lại bản đã duyệt để bàn giao cho người phụ trách kênh.'
                  : 'Check the revision against the brief and quality review. Keep the approved copy for the channel owner.',
              ],
            ]}
          />
        </div>
      </section>

      <section className="ag-section ag-section-tint" id="try">
        <div className="ag-wrap ag-lab">
          <div data-ag-reveal>
            <small>02 / Mộc Café · Reels</small>
            <h2>{catalog(vi).keng.heading}</h2>
            <p>{catalog(vi).keng.text}</p>
            <p>
              {vi
                ? 'Bấm phát trên ảnh để xem ba cảnh liên tiếp. Mỗi cảnh kéo dài 5 giây.'
                : 'Press play on the image to preview three consecutive five-second shots.'}
            </p>
          </div>
          <Keng vi={vi} />
        </div>
      </section>
    </>
  );
}

function Closing({ vi, id }: { vi: boolean; id: Agent }) {
  const data = catalog(vi);
  const answers = {
    photo: vi
      ? [
          'Agent và người chỉnh ảnh có dùng chung một file không?',
          'Có. Khi kết nối qua MCP, agent có thể thao tác trên tài liệu đang mở. Bạn kiểm tra các lớp rồi tiếp tục chỉnh bằng công cụ trong app.',
        ]
      : [
          'Can I keep editing after the agent finishes?',
          'Yes. With an MCP connection the agent can work on the open document. Inspect the layers and continue in the editor.',
        ],
    effect: vi
      ? [
          'Có thể dùng lại intro cho chiến dịch sau không?',
          'Giữ dự án .ecproj và các tệp nguồn. Tạo bản sao rồi thay logo, chữ hoặc thời điểm xuất hiện trước khi xuất video mới.',
        ]
      : [
          'Can I reuse the intro?',
          'Keep the .ecproj project and source assets. Duplicate the project and replace the logo, type or timing before rendering.',
        ],
    vixi: vi
      ? [
          'Bấm duyệt trong demo có đăng bài không?',
          'Không. Bản thử chỉ thay trạng thái trên trang. Trong app, bạn cần kết nối kênh và chọn cách duyệt hoặc đặt lịch phù hợp.',
        ]
      : [
          'Does approval publish a post here?',
          'No. The preview only updates the page. In the app you connect a channel and configure the review or scheduling process.',
        ],
    keng: vi
      ? [
          'Nếu brief còn thiếu giá hoặc ưu đãi thì sao?',
          'Nhóm có thể bổ sung brief và đưa bản viết lại qua bước kiểm tra trước khi duyệt. Mỗi kênh có thể dùng định dạng riêng.',
        ]
      : [
          'What if the brief is missing details?',
          'The team can update the brief and send the revision back through review before approval. Each channel can have its own format.',
        ],
  }[id];

  return (
    <section className="ag-closing">
      <div className="ag-wrap ag-closing-faq">
        <details>
          <summary>
            {answers[0]} <Plus size={20} />
          </summary>
          <p>{answers[1]}</p>
        </details>
      </div>

      <div className="ag-closing-cta">
        <div className="ag-wrap ag-closing-cta-inner">
          <div>
            <span className="ag-eyebrow">VIETSTRIX / NEXT STEP</span>
            <h2>{vi ? 'Muốn thử với dự án của bạn?' : 'Have a project in mind?'}</h2>
          </div>
          <div className="ag-dir-actions">
            <Link className="ag-cta ag-cta-light" href="/contact-us">
              {vi ? 'Trao đổi với Vietstrix' : 'Talk to Vietstrix'} <ArrowUpRight size={18} />
            </Link>
            <Link className="ag-cta-ghost" href="/services/ai-agent-development">
              {vi ? 'Dịch vụ AI Agent' : 'AI Agent Service'} <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      <div className="ag-next-wrap">
        <div className="ag-wrap">
          <div className="ag-next-head">
            <span>{vi ? 'KHÁM PHÁ AGENT KHÁC' : 'EXPLORE OTHER AGENTS'}</span>
            <Link href="/agents">
              {vi ? 'Tất cả agent' : 'All agents'} <ArrowUpRight size={15} />
            </Link>
          </div>
          <nav aria-label="Agents" className="ag-next-grid">
            {agents
              .filter((key) => key !== id)
              .map((key) => (
                <Link key={key} href={`/agents/${key}`} className="ag-next-card">
                  <div>
                    <small>
                      {data[key].index} / {data[key].category}
                    </small>
                    <strong>{data[key].name}</strong>
                  </div>
                  <ArrowUpRight size={18} />
                </Link>
              ))}
          </nav>
        </div>
      </div>
    </section>
  );
}

export default async function AgentPage(props: Props) {
  const { id, vi } = await details(props);
  const Product = { photo: PhotoPage, effect: EffectPage, vixi: VixiPage, keng: KengPage }[id];
  return (
    <AgentMotion className={`vs-ag ag-product ${id}`}>
      <AgentSubnav active={id} vi={vi} />
      <Product vi={vi} />
      <Closing id={id} vi={vi} />
    </AgentMotion>
  );
}
