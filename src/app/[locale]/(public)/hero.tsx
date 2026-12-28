import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { HeroBackground } from '@/components/animations/hero-background';

export default function HeroSection() {
  const vi = useLocale() === 'vi';
  const t = useTranslations('Page');
  return (
    <section className="home-hero min-h-screen bg-white relative overflow-clip flex items-center lg:items-end pb-8 lg:pb-16">
      <HeroBackground />
      {/* Content Layer - Standard container with max-width */}
      <div className="hero-copy w-full relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="w-full mx-auto pt-24 pb-4 lg:pt-28 lg:pb-0">
          {/* Hero Content Grid - Modern layout structure */}
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end"
          >
            {/* Left Column: Main Title (spans 9/12 on desktop) */}
            <div className="lg:col-span-9 space-y-6">
              {/* Eyebrow / Prefix */}
              <span className="hero-title-prefix block text-xs sm:text-sm md:text-base font-bold tracking-[0.25em] text-white/90 uppercase">
                {t('Hero.titlePrefix')}
              </span>

              {/* Main Title */}
              <h1
                className="hero-title-main font-black text-white leading-[1.05] tracking-tighter"
                style={{
                  fontSize: 'clamp(32px, 6vw, 100px)',
                  textShadow: '0 2px 20px rgba(0,0,0,0.15)'
                }}
              >
                {t('Hero.titleSuffix')}
              </h1>
            </div>

            {/* Right Column: Description + CTA (spans 3/12 on desktop) */}
            <div className="lg:col-span-3 space-y-6 lg:pb-2">
              {/* Description */}
              <p className="hero-description text-sm sm:text-base lg:text-lg font-medium text-white/95 leading-relaxed max-w-md">
                {t('Hero.description')}
              </p>

              {/* CTA Buttons */}
              <div className="hero-buttons flex flex-row flex-wrap gap-3">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-white hover:bg-white/95 border border-white transition-all duration-300 group"
                >
                  <span className="font-bold uppercase tracking-[0.15em] text-xs sm:text-sm text-main">
                    {vi ? 'Liên hệ' : 'Contact Us'}
                  </span>
                </Link>

                <Link
                  href="/services/ai-agent-development"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-transparent hover:bg-white/10 border border-white/50 hover:border-white transition-all duration-300 group"
                >
                  <span className="font-bold uppercase tracking-[0.15em] text-xs sm:text-sm text-white">
                    AI Agents ↗
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
