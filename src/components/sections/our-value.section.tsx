'use client';

import { useEffect, useRef } from 'react';
import { useMotionEnabled } from '@/contexts/motion.context';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from 'next-intl';

export default function OurValueSection() {
  const motion = useMotionEnabled();
  const locale = useLocale();
  const viText =
    'Ý tưởng của khách hàng luôn là nền tảng cho mọi dự án. Từ những định hướng ban đầu, tụi mình kết hợp tư duy thiết kế và công nghệ để tạo nên những trải nghiệm số được cá nhân hóa, khác biệt và hiệu quả.';
  const enText =
    "Our clients' ideas are the foundation of every project. Starting from their initial vision, we combine design thinking and technology to create personalized, distinctive, and effective digital experiences.";

  const sentence = locale === 'vi' ? viText : enText;
  const words = sentence.split(' ');
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root || !motion) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add({
      desktop: '(min-width: 1024px) and (min-height: 600px)',
      all: 'all',
    }, ({ conditions }) => {
      const pin = conditions?.desktop && root.scrollHeight <= window.innerHeight + 1;
      const distance = pin ? window.innerWidth * 0.6 : 80;
      gsap.from(root.querySelectorAll('.fly-word'), {
        x: i => Math.cos(i * 2.4) * distance,
        y: i => Math.sin(i * 2.4) * distance,
        rotation: i => (i % 2 ? -1 : 1) * (pin ? 160 : 18),
        opacity: 0,
        scale: 0.65,
        duration: 0.65,
        stagger: 0.015,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: root,
          start: pin ? 'top top' : 'top 65%',
          end: pin ? '+=100%' : 'bottom top',
          pin,
          scrub: pin ? 0.65 : false,
          toggleActions: 'play none none reverse',
        },
      });
    });
    return () => media.revert();
  }, [locale, motion]);

  return (
    <section ref={section}
      className="relative min-h-screen bg-main text-white overflow-hidden flex flex-col justify-center items-center py-20 px-6 md:px-12"
    >
      {/* Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-500/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Text Container */}
      <div className="w-full max-w-5xl flex items-center justify-center min-h-[400px]">
        <div
          className="relative w-full text-center flex flex-wrap justify-center gap-x-[0.25em] gap-y-[0.35em] font-extrabold uppercase text-xl sm:text-2xl md:text-4xl lg:text-5xl leading-[1.35] tracking-tight text-white"
        >
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="fly-word inline-block relative"
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}