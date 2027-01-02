import { MotionProvider } from '@/contexts/motion.context';
import type { LayoutProps } from '@/types';
import FooterSection from './footer';
import NavBar from './nav';
import { PageTransition } from './page-transition';

export const PublicLayout: React.FC<LayoutProps & { locale?: string }> = ({
  children,
  locale = 'vi',
}) => {
  return (
    <MotionProvider>
      {/* Main Content Area (slides up over footer) */}
      <div className="relative z-10 bg-white flex-1 flex flex-col shadow-[0_15px_30px_rgba(0,0,0,0.08)]">
        <NavBar locale={locale} />
        <section className="flex-1">
          <PageTransition>{children}</PageTransition>
        </section>
        <div id="footer-boundary" aria-hidden="true" className="absolute bottom-0 h-px w-full" />
      </div>

      {/* Sticky Footer Area (reveals from behind) */}
      <div className="sticky bottom-0 z-0 w-full">
        <FooterSection />
      </div>
    </MotionProvider>
  );
};
