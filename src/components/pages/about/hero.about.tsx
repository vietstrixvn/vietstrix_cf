'use client';

import { Container } from '@/components/wrappers/container';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { useInView } from '@/hooks/useInView';
import { useMotionEnabled } from '@/contexts/motion.context';
import { HeroBackground } from '@/components/animations/hero-background';

const About3DLogo = dynamic(
  () => import('./about-logo').then((mod) => mod.About3DLogo),
  { ssr: false }
);

export const AboutHeroSetion = () => {
  const t = useTranslations('About');
  const { ref, isInView } = useInView(0, '350px');
  const motion = useMotionEnabled();

  const first = t('Hero.title.t1');
  const second = t('Hero.title.t2');
  const splitText = (text: string, offset = 0) => {
    return text.split('').map((char, index) => (
      <span
        key={index}
        className="char-reveal inline-block"
        style={{
          display: char === ' ' ? 'inline' : 'inline-block',
          transformOrigin: 'bottom center',
          animationDelay: (index + offset) * 30 + 'ms',
        }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section
      className="w-full min-h-screen py-16 bg-white md:py-24 relative overflow-hidden pt-20 sm:pt-24 flex items-center justify-center"
    >
      <HeroBackground />

      <Container className="mx-auto relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center w-full">
          {/* Left Column: Big uppercase H1 text reveal */}
          <div className="lg:col-span-8 flex flex-col items-start justify-center w-full">
            <h1 className="uppercase font-black text-main text-[40px] sm:text-[56px] md:text-[72px] lg:text-[80px] xl:text-[96px] leading-[0.85] tracking-tighter flex flex-col w-full">
              {/* Row 1 */}
              <span className="text-white flex flex-wrap">
                {splitText(first)}
              </span>
              {/* Row 2 */}
              <span className="ml-[32px] sm:ml-[60px] md:ml-[80px] lg:ml-[120px] text-white py-2 sm:py-3 md:py-4 flex flex-wrap">
                {splitText(second, first.length)}
              </span>
              {/* Row 3 */}
              <span className="text-white flex flex-wrap">
                {splitText(t('Hero.title.t3'), first.length + second.length)}
              </span>
            </h1>
          </div>

          {/* Right Column: Rotating 3D Logo GLB */}
          <div ref={ref} className="brand-model brand-model-light lg:col-span-4 w-full h-[280px] md:h-[400px] lg:h-[550px]">
            {isInView && motion && <About3DLogo />}
          </div>
        </div>
      </Container>
    </section>
  );
};
