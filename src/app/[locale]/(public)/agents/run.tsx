'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Check,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  StepForward,
} from 'lucide-react';
import type { Agent } from './catalog';
import './run.css';
function examples(vi: boolean) {
  return vi
    ? {
        photo: [
          'Chỉnh ảnh tông ấm, tăng tương phản, thêm chữ “NẮNG HẠ”.',
          'Chuyển sang đen trắng, làm sáng và thêm chữ “MONO”.',
          'Chỉnh tông lạnh, tăng tương phản, không chữ.',
        ],
        effect: [
          'Dựng intro xanh 10 giây, kết bằng chữ “STUDIO”.',
          'Dựng intro tím 6 giây, kết bằng chữ “DREAM”.',
          'Dựng intro đen trắng 8 giây, không chữ.',
        ],
        vixi: [
          'Viết bài Threads về “chỉnh màu chân dung”.',
          'Viết bài LinkedIn về “thiết kế website”.',
          'Viết bài Instagram về “cà phê sáng”.',
        ],
        keng: [
          'Lên kịch bản 15 giây cho “cà phê muối”.',
          'Quay không gian quán “Mộc” lúc sáng sớm.',
          'Quay hậu trường pha “cà phê đá”.',
        ],
      }
    : {
        photo: [
          'Warm the portrait, add contrast and title it “SUMMER”.',
          'Make it black and white, brighten and add “MONO”.',
          'Cool tones, higher contrast, no text.',
        ],
        effect: [
          'Make a blue 10s intro ending with “STUDIO”.',
          'Make a purple 6s intro ending with “DREAM”.',
          'Make an 8s monochrome intro, no text.',
        ],
        vixi: [
          'Write a Threads post about “portrait colors”.',
          'Write a LinkedIn post about “website design”.',
          'Write an Instagram post about “morning coffee”.',
        ],
        keng: [
          'Plan a 15s reel about “salted coffee”.',
          'Show the café interior at “Mộc”.',
          'Film behind the scenes making “iced coffee”.',
        ],
      };
}
function plan(id: Agent, request: string, vi: boolean) {
  const t = (vn: string, en: string) => (vi ? vn : en);
  const words = request
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd');
  const quoted = request.match(/[“"]([^"”]+)[”"]/u)?.[1]?.trim();
  const mono = /den trang|monochrome|black (and|&) white|mono\b/.test(words);
  const cool = /lanh|cool|cold/.test(words);
  const purple = /\btim\b|purple|violet/.test(words);
  const textOff = /khong (them )?chu|no text|without text/.test(words);
  const name = textOff
    ? ''
    : (quoted || request.match(/(?:chữ|title|text)\s*[:：]?\s+([^,.!?]+)/iu)?.[1] || '').slice(
        0,
        28,
      );
  const length = Math.max(
    5,
    Math.min(10, Number(words.match(/\b(\d+)\s*(?:s\b|sec|giay)/)?.[1]) || 10),
  );
  const channel = words.includes('linkedin')
    ? 'LinkedIn'
    : words.includes('instagram')
      ? 'Instagram'
      : 'Threads';
  const subject = (quoted || request.replace(/^.*?(?:về |about |cho )/i, '')).slice(0, 70);
  const scene = /khong gian|interior|window/.test(words)
    ? 1
    : /hau truong|behind/.test(words)
      ? 2
      : 0;
  const color = mono
    ? t('Đen trắng', 'Monochrome')
    : cool
      ? t('Tông lạnh', 'Cool tones')
      : t('Nắng ấm', 'Warm tones');
  const exposure = /toi hon|darker|giam sang/.test(words)
    ? -15
    : /sang|bright/.test(words)
      ? 18
      : 8;
  const contrast = /tuong phan|contrast/.test(words) ? 22 : 8;
  const steps = {
    photo: [
      t('Ảnh gốc', 'Original'),
      color,
      t('Ánh sáng', 'Light') + ' ' + (exposure > 0 ? '+' : '') + exposure,
      t('Tương phản', 'Contrast') + ' +' + contrast,
      ...(name ? ['T  ·  ' + name] : []),
    ],
    effect: [
      t('Mở cảnh', 'Opening'),
      t('Hiện logo', 'Logo reveal'),
      t('Tên thương hiệu', 'Wordmark'),
      name || t('Khung kết', 'Outro'),
    ],
    vixi: ['Research', 'Strategy', 'Copywriting', 'Design', 'Editing', 'Community', 'Analytics'],
    keng: [
      t('Chọn góc quay', 'Set direction'),
      t('Cảnh 1', 'Shot 1'),
      t('Cảnh 2', 'Shot 2'),
      t('Cảnh 3', 'Shot 3'),
    ],
  }[id];
  return { steps, mono, cool, purple, name, length, exposure, contrast, channel, subject, scene };
}
type Plan = ReturnType<typeof plan>;
type View = { vi: boolean; job: Plan; step: number };
function Layers({ vi, job, step }: View) {
  const [hidden, setHidden] = useState<number[]>([]);
  const visible = (i: number) => step >= i && !hidden.includes(i);
  const tone = job.mono
    ? 'grayscale(1)'
    : job.cool
      ? 'hue-rotate(-18deg) saturate(.85)'
      : 'sepia(.46) saturate(1.45)';
  const filter = [
    visible(1) ? tone : '',
    visible(2) ? 'brightness(' + (100 + job.exposure) + '%)' : '',
    visible(3) ? 'contrast(' + (100 + job.contrast) + '%)' : '',
  ]
    .join(' ')
    .trim();
  return (
    <div className="run-layers">
      <div className="run-portrait">
        <Image
          src="/agents/photo.webp"
          alt={vi ? 'Chân dung ngoài trời' : 'Outdoor portrait'}
          priority
          unoptimized
          fill
          style={{ filter: filter || 'none' }}
        />
        {visible(4) && job.name && <strong>{job.name}</strong>}
      </div>
      <aside>
        <b>{vi ? 'Lớp ảnh' : 'Layers'}</b>
        {job.steps
          .slice(0, Math.max(1, step + 1))
          .map((label, i) => (
            <button
              key={i}
              disabled={!i}
              aria-pressed={visible(i) || i === 0}
              data-active={i === step}
              onClick={() =>
                setHidden((old) => (old.includes(i) ? old.filter((n) => n !== i) : [...old, i]))
              }
            >
              {hidden.includes(i) ? <EyeOff /> : <Eye />}
              <span>{label}</span>
            </button>
          ))
          .reverse()}
        <small>{vi ? 'Bấm vào lớp để ẩn hoặc hiện.' : 'Toggle layers to compare.'}</small>
      </aside>
    </div>
  );
}
function Timeline({
  vi,
  job,
  step,
  active,
  building,
}: View & { active: boolean; building: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const cuts = [0, 2, 4, 7, 10];
  const start = cuts[Math.max(0, step)];
  const end = cuts[step + 1] ?? 0;
  useEffect(() => {
    const clip = ref.current!;
    const seek = () => {
      clip.pause();
      if (step < 0) return;
      if (building && active && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        clip.currentTime = start;
        clip.playbackRate = (end - start) / 1.35;
        clip.play().catch(() => {
          if (clip.paused && clip.currentTime === start) clip.currentTime = (start + end) / 2;
        });
      } else if (clip.currentTime < start || clip.currentTime >= end || !clip.currentTime)
        clip.currentTime = (start + end) / 2;
    };
    if (clip.readyState) seek();
    else clip.addEventListener('loadedmetadata', seek);
    return () => clip.removeEventListener('loadedmetadata', seek);
  }, [step, start, end, active, building]);
  const time = (s: number) => ((s * job.length) / 10).toFixed(1);
  return (
    <div className="run-cut">
      <div className="run-monitor">
        <video
          ref={ref}
          aria-label="Vietstrix Intro"
          src="/agents/effect.mp4"
          poster="/agents/effect.webp"
          muted
          playsInline
          preload="metadata"
          style={{
            filter: job.mono
              ? 'grayscale(1)'
              : job.purple
                ? 'hue-rotate(68deg) saturate(1.4)'
                : 'none',
          }}
          onError={() => setError(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.currentTime >= end && !v.paused) {
              v.pause();
              if (end < 10) v.currentTime = end - 0.02;
            }
            setPosition(v.currentTime);
          }}
        />
        {step === 3 && position >= 7 && <b>{job.name}</b>}
      </div>
      {error ? (
        <p role="alert">{vi ? 'Không tải được video mẫu.' : 'Sample video unavailable.'}</p>
      ) : (
        <div className="run-player">
          <button
            disabled={step < 0 || building}
            aria-label={
              playing ? (vi ? 'Dừng clip' : 'Pause clip') : vi ? 'Phát bản dựng' : 'Play edit'
            }
            onClick={() => {
              const v = ref.current!;
              if (!v.paused) {
                v.pause();
                return;
              }
              v.currentTime = 0;
              v.playbackRate = 10 / job.length;
              v.play().catch(() => setError(true));
            }}
          >
            {playing ? <Pause /> : <Play />}
          </button>
          <output>
            {time(position)} / {job.length}s
          </output>
          <div className="run-track">
            {job.steps.map((label, i) => (
              <span
                key={i}
                data-built={step >= i}
                data-active={step === i}
                style={{ flex: cuts[i + 1] - cuts[i] }}
              >
                {step >= i ? label : ''}
              </span>
            ))}
            <i style={{ left: position * 10 + '%' }} />
            <input
              type="range"
              step=".01"
              min={0}
              max={10}
              disabled={step < 0 || building}
              value={Math.min(position, end)}
              aria-label={vi ? 'Tua bản dựng' : 'Scrub edit'}
              onChange={(e) => {
                const v = ref.current!;
                v.pause();
                v.currentTime = Math.min(end, +e.target.value);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
function Campaign({ job, step, vi }: View) {
  const { subject: s, channel } = job;
  const copy =
    channel === 'LinkedIn'
      ? vi
        ? 'Với ' +
          s +
          ', đội bạn thường bắt đầu từ đâu? Hãy chia sẻ một quyết định giúp cả nhóm làm việc hiệu quả hơn.'
        : 'Where does your team start with ' + s + '? Share one decision that made the work easier.'
      : channel === 'Instagram'
        ? (vi
            ? 'Một khung hình kể chuyện ' + s + '. Bạn sẽ chọn góc nào?'
            : 'One frame to capture ' + s + '. Which angle would you choose?') + ' #Vietstrix'
        : vi
          ? 'Nói đến ' + s + ', điều đầu tiên bạn nghĩ tới là gì? Mình đang tìm một góc kể mới.'
          : 'What comes to mind when you hear ' + s + '? I’m looking for a fresh angle.';
  const answers = vi
    ? [
        'Chủ đề · ' + s,
        'Kênh · ' + channel + '\nMời người đọc chia sẻ trải nghiệm cá nhân.',
        'Hỏi người đọc về “' + s + '”.',
        'Đặt tiêu đề “' + s + '” trên ảnh bìa. Giữ chữ ngắn để đọc trên điện thoại.',
        copy,
        'Cảm ơn bạn đã chia sẻ! Điều gì khiến bạn chọn cách đó?',
        'Theo dõi bình luận và lượt bấm sau khi đăng.',
      ]
    : [
        'Topic · ' + s,
        'Channel · ' + channel + '\nAsk the reader for a personal example.',
        'Ask a question about “' + s + '”.',
        'Use “' + s + '” as a short cover headline that reads well on mobile.',
        copy,
        'Thanks for sharing! What made you choose that approach?',
        'Track comments and clicks after publishing.',
      ];
  const [selected, select] = useState<number | null>(null);
  const current = step === 6 ? (selected ?? step) : step;
  return (
    <div className="run-team">
      <aside>
        {job.steps.map((role, i) => (
          <button
            key={role}
            data-active={current === i}
            disabled={step !== 6}
            onClick={() => select(i)}
          >
            {i + 1}. {role}
            {i <= step && <Check />}
          </button>
        ))}
      </aside>
      <article>
        <b>Vixi · {channel}</b>
        <p>{current < 0 ? (vi ? 'Chờ chủ đề…' : 'Waiting for a topic…') : answers[current]}</p>
        {step >= 4 && current !== 4 && <blockquote>{copy}</blockquote>}
      </article>
    </div>
  );
}
function Story({ vi, job, step }: View) {
  const lines = (
    vi
      ? [
          ['Cận cảnh lớp kem', 'Nghiêng nhẹ ly', 'Ngụm đầu tiên'],
          ['Nắng trên mặt bàn', 'Ly bên cửa sổ', 'Toàn cảnh quán'],
          ['Cân hạt cà phê', 'Rót kem muối', 'Trao ly cho khách'],
        ]
      : [
          ['Cream close-up', 'Tilt the glass', 'First sip'],
          ['Sun on the table', 'Window seat', 'Wide shot'],
          ['Weigh the beans', 'Pour the cream', 'Serve the drink'],
        ]
  )[job.scene];
  return (
    <div className="run-story">
      <b>{step < 0 ? 'Mộc Café' : job.subject} · 15s</b>
      <div>
        {lines.map((line, i) => (
          <figure key={i} data-active={i === step - 1}>
            {step > i && (
              <Image
                src={`/agents/shot-${job.scene * 3 + i}.webp`}
                alt={line}
                width={332}
                height={504}
                unoptimized
              />
            )}
            <figcaption>
              0:{['00', '05', '10'][i]} {step > i && line}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
export function AgentRun({ id, vi }: { id: Agent; vi: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const samples = examples(vi)[id];
  const [text, setText] = useState(samples[0]);
  const [request, submit] = useState(samples[0]);
  const [mode, setMode] = useState<'ready' | 'typing' | 'running' | 'paused' | 'done' | 'edit'>(
    'ready',
  );
  const [step, move] = useState(-1);
  const [run, restart] = useState(0);
  const [active, setActive] = useState(false);
  const job = plan(id, request, vi);
  const last = job.steps.length - 1;
  const busy = mode === 'running' || mode === 'typing';
  useEffect(() => {
    const target = root.current!;
    let inView = false;
    function update() {
      setActive(inView && !document.hidden);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= 0.45;
        update();
      },
      { threshold: 0.45 },
    );
    observer.observe(target);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  useEffect(() => {
    if (!active) return;
    if (mode === 'ready' && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (mode === 'edit' || mode === 'paused' || mode === 'done') return;
    const timer = setTimeout(
      () => {
        if (mode === 'ready') {
          setText('');
          setMode('typing');
        } else if (mode === 'typing') {
          if (text.length < request.length) setText(request.slice(0, text.length + 2));
          else setMode('running');
        } else if (step === last) setMode('done');
        else move(step + 1);
      },
      mode === 'ready'
        ? 420
        : mode === 'typing'
          ? text.length === request.length
            ? 430
            : 49
          : step < 0
            ? 220
            : id === 'vixi'
              ? 1550
              : id === 'effect'
                ? 1650
                : 1250,
    );
    return () => clearTimeout(timer);
  }, [active, mode, step, text, request, last, id]);
  function start(value: string, typeExample = false) {
    const animate = typeExample && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!value.trim()) return;
    setText(animate ? '' : value);
    submit(value.trim());
    move(-1);
    restart((n) => n + 1);
    setMode(animate ? 'typing' : 'running');
  }
  function edit() {
    if (mode === 'typing') setText(request);
    setMode('edit');
  }
  const t = (vn: string, en: string) => (vi ? vn : en);
  const title = {
    photo: 'Vietstrix Photo',
    effect: 'Vietstrix Effect',
    vixi: 'AI Workforce',
    keng: 'KENG · Reels',
  }[id];
  const hint = {
    photo: t(
      'Ấm, lạnh hoặc đen trắng · Đặt tiêu đề trong “ ”',
      'Warm, cool or monochrome · Put titles in “ ”',
    ),
    effect: t(
      'Xanh, tím hoặc đen trắng · 5–10 giây · Chữ trong “ ”',
      'Blue, purple or monochrome · 5–10s · Title in “ ”',
    ),
    vixi: t(
      'Threads, LinkedIn hoặc Instagram · Chủ đề trong “ ”',
      'Threads, LinkedIn or Instagram · Topic in “ ”',
    ),
    keng: t(
      'Cà phê, không gian hoặc hậu trường · Tên trong “ ”',
      'Coffee, interior or behind the scenes · Name in “ ”',
    ),
  }[id];
  const props = { job, step, vi };
  return (
    <div className="agent-run" ref={root}>
      <header>
        <b>
          <Sparkles />
          {title}
        </b>
        <small>
          {t('Mô phỏng', 'Simulation')} · {step + 1}/{job.steps.length}
        </small>
      </header>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          start(text);
        }}
      >
        <div>
          <textarea
            rows={2}
            maxLength={150}
            spellCheck={false}
            aria-label={t('Yêu cầu cho agent', 'Agent prompt')}
            value={text}
            onFocus={edit}
            onChange={(e) => {
              setText(e.target.value);
              setMode('edit');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                start(text);
              }
            }}
          />
          <button
            type="submit"
            disabled={!text.trim() || mode === 'typing'}
            aria-label={t('Gửi yêu cầu', 'Submit prompt')}
          >
            <ArrowUp />
          </button>
        </div>
        <small>{hint}</small>
      </form>
      <div key={run} className="run-stage">
        {id === 'photo' ? (
          <Layers {...props} />
        ) : id === 'effect' ? (
          <Timeline {...props} active={active} building={mode === 'running'} />
        ) : id === 'vixi' ? (
          <Campaign {...props} />
        ) : (
          <Story {...props} />
        )}
      </div>
      <div className="run-status">
        <span role="status">
          {mode === 'edit' || mode === 'ready'
            ? t('Nhập yêu cầu', 'Enter a prompt')
            : mode === 'typing'
              ? t('Đang nhập ví dụ…', 'Typing example…')
              : mode === 'done'
                ? t('Đã xong · Xem lại kết quả', 'Done · Review the result')
                : step < 0
                  ? t('Chuẩn bị…', 'Preparing…')
                  : job.steps[step]}
        </span>
        <button
          type="button"
          onClick={() => {
            if (busy) {
              if (mode === 'typing') setText(request);
              setMode('paused');
            } else if (mode === 'paused') setMode('running');
            else start(text, mode === 'done');
          }}
          disabled={!busy && !text.trim()}
        >
          {busy ? <Pause /> : mode === 'done' ? <RotateCcw /> : <Play />}
          {busy
            ? t('Tạm dừng', 'Pause')
            : mode === 'paused'
              ? t('Tiếp tục', 'Resume')
              : mode === 'done'
                ? t('Chạy lại', 'Replay')
                : t('Chạy thử', 'Run')}
        </button>
        {mode === 'paused' && (
          <button
            aria-label={t('Bước kế tiếp', 'Next step')}
            onClick={() => {
              if (step === last) setMode('done');
              else move(step + 1);
            }}
          >
            <StepForward />
          </button>
        )}
      </div>
      <div className="run-samples">
        {samples.map((sample, i) => (
          <button key={sample} title={sample} onClick={() => start(sample, true)}>
            {
              {
                photo: vi ? ['Nắng ấm', 'Đen trắng', 'Tông lạnh'] : ['Warm', 'Mono', 'Cool'],
                effect: vi
                  ? ['Xanh · 10s', 'Tím · 6s', 'Đơn sắc · 8s']
                  : ['Blue · 10s', 'Purple · 6s', 'Mono · 8s'],
                vixi: ['Threads', 'LinkedIn', 'Instagram'],
                keng: vi
                  ? ['Món', 'Không gian', 'Hậu trường']
                  : ['Drink', 'Interior', 'Behind the scenes'],
              }[id][i]
            }
          </button>
        ))}
      </div>
    </div>
  );
}
