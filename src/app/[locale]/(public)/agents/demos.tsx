'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import {
  Aperture,
  Check,
  RotateCcw,
  Play,
  Square,
  PanelsTopLeft,
  NotebookPen,
  SlidersHorizontal,
  ArrowRight,
} from 'lucide-react';

type Props = { vi: boolean };
function Choices({
  items,
  active,
  onSelect,
}: {
  items: string[];
  active: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="ag-options">
      {items.map((s, i) => (
        <button key={s} aria-pressed={active === i} onClick={() => onSelect(i)}>
          {s}
        </button>
      ))}
    </div>
  );
}

export function Photo({ vi }: Props) {
  const [look, setLook] = useState(1);
  const [split, setSplit] = useState(40);
  const [light, setLight] = useState(5);
  const [contrast, setContrast] = useState(10);
  const filters = ['saturate(1.35)', 'sepia(.48) saturate(1.35)', 'grayscale(1)'];
  const filter =
    filters[look] + ' brightness(' + (100 + light) + '%) contrast(' + (100 + contrast) + '%)';
  return (
    <div className="ag-window">
      <div className="ag-bar">
        <Aperture /> Portrait_01.jpg{' '}
        <button
          aria-label={vi ? 'Đặt lại' : 'Reset'}
          onClick={() => {
            setLook(1);
            setLight(5);
            setContrast(10);
            setSplit(40);
          }}
        >
          <RotateCcw />
        </button>
      </div>
      <div className="ag-editor">
        <div className="ag-photo">
          <Image
            src="/agents/photo.webp"
            alt={vi ? 'Chân dung ngoài trời' : 'Outdoor portrait'}
            fill
            priority
            unoptimized
          />
          <Image
            src="/agents/photo.webp"
            alt=""
            fill
            priority
            unoptimized
            style={{ filter, clipPath: `inset(0 0 0 ${split}%)` }}
          />
          <span>{vi ? 'Gốc' : 'Before'}</span>
          <span>{vi ? 'Đã chỉnh' : 'After'}</span>
          <div className="ag-divider" style={{ left: split + '%' }}>
            <b>↔</b>
          </div>
          <input
            aria-label={vi ? 'So sánh ảnh' : 'Compare images'}
            type="range"
            min="0"
            max="100"
            value={split}
            onChange={(e) => setSplit(+e.target.value)}
          />
        </div>
        <div className="ag-panel">
          <h3>
            <SlidersHorizontal />
            {vi ? 'Chỉnh màu' : 'Color'}
          </h3>
          <Choices
            items={vi ? ['Rực rỡ', 'Phim ấm', 'Đen trắng'] : ['Vivid', 'Warm film', 'Mono']}
            active={look}
            onSelect={setLook}
          />
          <label>
            {vi ? 'Ánh sáng' : 'Light'} <output>{light}</output>
            <input
              type="range"
              min="-50"
              max="50"
              value={light}
              onChange={(e) => setLight(+e.target.value)}
            />
          </label>
          <label>
            {vi ? 'Tương phản' : 'Contrast'} <output>{contrast}</output>
            <input
              type="range"
              min="-50"
              max="50"
              value={contrast}
              onChange={(e) => setContrast(+e.target.value)}
            />
          </label>
        </div>
      </div>
    </div>
  );
}

function captions(topic: string, vi: boolean) {
  return vi
    ? [
        `Bạn nghĩ đến điều gì đầu tiên khi nghe “${topic}”? Mình là Vixi, đang tìm một góc kể mới. Kể mình nghe với!`,
        `${topic} ✨\n\nHôm nay Vixi muốn nhìn chủ đề này qua ống kính của bạn. Đăng một tấm hình và gắn thẻ @vietstrix nhé!\n\n#Vixi #Vietstrix`,
        `Tuần này, đội ngũ Vietstrix đang tìm hiểu chủ đề “${topic}”. Nếu chỉ có 30 giây để giới thiệu với một khách hàng mới, bạn sẽ bắt đầu bằng ví dụ nào?`,
      ]
    : [
        `What comes to mind when you hear “${topic}”? I’m Vixi and I’m looking for a fresh angle. Tell me yours!`,
        `${topic} ✨\n\nLet’s see this through your lens. Share a photo and tag @vietstrix!\n\n#Vixi #Vietstrix`,
        `This week at Vietstrix, we’re exploring “${topic}”. If you had 30 seconds to introduce it to a new client, what example would you start with?`,
      ];
}
export function Vixi({ vi }: Props) {
  const [channel, setChannel] = useState(0);
  const [topic, setTopic] = useState(
    vi ? 'Ngày đầu làm marketing của Vixi' : 'Vixi’s first day in marketing',
  );
  const [drafts, setDrafts] = useState(() => captions(topic, vi));
  const [approved, setApproved] = useState<Record<number, boolean>>({});
  function mark(value: boolean) {
    setApproved((old) => ({ ...old, [channel]: value }));
  }
  return (
    <div className="ag-window">
      <div className="ag-bar">
        <PanelsTopLeft /> Vietstrix Marketing <span>@vietstrix</span>
      </div>
      <div className="ag-body">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (topic.trim()) {
              setDrafts(captions(topic.trim(), vi));
              setApproved({});
            }
          }}
        >
          <input
            type="text"
            maxLength={90}
            aria-label={vi ? 'Chủ đề' : 'Topic'}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <button disabled={!topic.trim()}>
            {vi ? 'Soạn lại' : 'Rewrite'} <ArrowRight />
          </button>
        </form>
        <Choices
          items={['Threads', 'Instagram', 'LinkedIn']}
          active={channel}
          onSelect={setChannel}
        />
        <div className="ag-post">
          <Image src="/agents/vixi.webp" width={240} height={300} priority unoptimized alt="Vixi" />
          <div>
            <b>Vixi · @vietstrix</b>
            <textarea
              aria-label={vi ? 'Bản nháp' : 'Draft'}
              value={drafts[channel]}
              onChange={(e) => {
                setDrafts(drafts.map((s, i) => (i === channel ? e.target.value : s)));
                mark(false);
              }}
            />
          </div>
        </div>
        <div className="ag-approval">
          <span>{vi ? 'Chỉ xem thử · Không đăng bài' : 'Preview only · No publishing'}</span>
          <button
            disabled={!drafts[channel].trim()}
            aria-pressed={!!approved[channel]}
            onClick={() => mark(!approved[channel])}
          >
            <Check />
            {approved[channel] ? (vi ? 'Đã duyệt' : 'Approved') : vi ? 'Duyệt bài' : 'Approve'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Keng({ vi }: Props) {
  const [angle, setAngle] = useState(0);
  const [shot, setShot] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (shot === 2) setPlaying(false);
      else setShot(shot + 1);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [playing, shot]);
  const stories = vi
    ? [
        [
          'Vì sao ly này uống không cần khuấy?',
          'Quay sát lớp kem muối',
          'Nghiêng ly để thấy hai lớp',
          'Nhấp ngụm đầu tiên',
          'Kem mằn mặn chạm môi trước.',
          'Ngay phía dưới là cà phê đậm.',
          'Thử một ngụm ở Mộc nhé.',
        ],
        [
          'Góc nào ở Mộc đón nắng đầu tiên?',
          'Lấy nét vệt nắng trên bàn',
          'Đặt ly sát khung cửa',
          'Kéo máy ra toàn cảnh',
          'Tám giờ sáng, nắng vừa chạm mép bàn.',
          'Ngồi bên cửa sổ, gọi một ly cà phê muối.',
          'Một góc nhỏ cho buổi sáng thong thả.',
        ],
        [
          'Trước khi quán mở cửa…',
          'Quay tay cân hạt',
          'Cận cảnh rót lớp kem',
          'Đẩy ly về phía khách',
          'Mộc bắt đầu buổi sáng bằng mùi hạt mới xay.',
          'Thêm một lớp kem muối vừa đánh.',
          'Ly đầu ngày của bạn đây.',
        ],
      ]
    : [
        [
          'Why skip the stir?',
          'Zoom in on the salted cream',
          'Tilt the glass to show both layers',
          'Film the first sip',
          'First, a hint of salt on your lips.',
          'Then the bold coffee underneath.',
          'Take a sip at Mộc.',
        ],
        [
          'Where does sunlight land first?',
          'Focus on the sunlit table',
          'Place the glass by the window',
          'Pull back for a wide shot',
          'At eight, the light reaches our table.',
          'Take a window seat and order a salted coffee.',
          'A little corner for a slow morning.',
        ],
        [
          'Before the café opens…',
          'Weigh the beans',
          'Pour the cream in close-up',
          'Slide the glass toward the guest',
          'Mộc wakes up to freshly ground beans.',
          'Top with whipped salted cream.',
          'Your first cup is ready.',
        ],
      ];
  const story = stories[angle];
  return (
    <div className="ag-window">
      <div className="ag-bar">
        <NotebookPen /> Mộc Café <span>Reels · 15s</span>
      </div>
      <div className="ag-body">
        <Choices
          items={
            vi
              ? ['Món đặc trưng', 'Không gian', 'Hậu trường']
              : ['Signature drink', 'Space', 'Behind the scenes']
          }
          active={angle}
          onSelect={(i) => {
            setPlaying(false);
            setAngle(i);
            setShot(0);
          }}
        />
        <div className="ag-story">
          <div className="ag-frame">
            <Image
              src={`/agents/shot-${angle * 3 + shot}.webp`}
              alt={story[shot + 1]}
              fill
              unoptimized
              priority
            />
            <span aria-live="polite">{story[shot + 4]}</span>
            <button
              aria-label={playing ? (vi ? 'Dừng' : 'Stop') : vi ? 'Xem 3 cảnh' : 'Play all shots'}
              onClick={() => {
                if (!playing) setShot(0);
                setPlaying(!playing);
              }}
            >
              {playing ? <Square /> : <Play />}
            </button>
          </div>
          <div>
            <h3>{story[0]}</h3>
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                aria-pressed={shot === i}
                onClick={() => {
                  setPlaying(false);
                  setShot(i);
                }}
              >
                <b>{['00', '05', '10'][i]}s</b>
                {story[i + 1]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
