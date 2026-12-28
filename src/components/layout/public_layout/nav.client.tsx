'use client';

import { useState, useEffect, useRef } from 'react';
import { useLocale } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { usePathname, Link } from '@/i18n/navigation';
import { LangButton } from '@/components/buttons/language.button';
import { CustomImage } from '@/components/media/image.component';
import { Container } from '@/components/wrappers/container';
import { Icons } from '@/assets';
import gsap from 'gsap';
import { useMotionEnabled } from '@/contexts/motion.context';

import { BlogMenu, MobileBlogMenu } from './blog-menu';
import type { BlogGroup } from './blog-groups';

export default function NavBarClient({ groups }: { groups: BlogGroup[] }) {
  const vi = useLocale() === 'vi';
  const navItems = [
    { label: vi ? 'Trang chủ' : 'Home', href: '/' },
    { label: vi ? 'Giới thiệu' : 'About us', href: '/about-us' },
    { label: vi ? 'Dịch vụ' : 'Services', href: '/services' },
    { label: vi ? 'Dự án' : 'Projects', href: '/projects' },
    { label: vi ? 'Bài viết' : 'Blog', href: '/blogs' },
  ] as const;
  const services = [
    { label: vi ? 'Thiết kế website' : 'Custom websites', href: '/services/custom-website-design' },
    { label: vi ? 'Xây dựng AI Agent' : 'AI agent development', href: '/services/ai-agent-development' },
  ] as const;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const reducedMotion = !useMotionEnabled();
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const isWhiteTextPage = pathname === '/' || pathname === '/about-us';

  // Optimized scroll listener with RAF
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // 🎯 GSAP navbar animation - optimized with kill + will-change
  useEffect(() => {
    if (!containerRef.current) return;

    // Kill previous tween to prevent conflicts
    if (tweenRef.current) {
      tweenRef.current.kill();
    }

    // Set will-change before animation
    if (!containerRef.current) return;
    gsap.set(containerRef.current, { willChange: 'transform, opacity' });

    if (scrolled) {
      // Scrolled state: solid white card with primary-200 border and 4 '+' corners (no rounding)
      tweenRef.current = gsap.to(containerRef.current, {
        padding: window.innerWidth < 480 ? '10px 8px' : '12px 24px',
        backgroundColor: '#ffffff',
        backdropFilter: 'blur(0px)',
        borderColor: '#aee5ff',
        boxShadow: '0 10px 30px -10px rgba(0, 75, 161, 0.12)',
        borderRadius: '0px',
        duration: reducedMotion ? 0 : 0.5,
        ease: 'power2.out',
        onComplete: () => {
          // Remove will-change after animation completes
          if (containerRef.current) gsap.set(containerRef.current, { willChange: 'auto' });
        }
      });
    } else {
      // Unscrolled state: full width transparent
      tweenRef.current = gsap.to(containerRef.current, {
        padding: window.innerWidth < 480 ? '10px 8px' : '12px 16px',
        backgroundColor: 'rgba(255, 255, 255, 0)',
        backdropFilter: 'blur(0px)',
        borderColor: 'rgba(255, 255, 255, 0)',
        boxShadow: 'none',
        borderRadius: '0px',
        duration: reducedMotion ? 0 : 0.5,
        ease: 'power2.out',
        onComplete: () => {
          if (containerRef.current) gsap.set(containerRef.current, { willChange: 'auto' });
        }
      });
    }

    return () => {
      if (tweenRef.current) {
        tweenRef.current.kill();
      }
    };
  }, [scrolled, reducedMotion]);

  // 🎯 GSAP mobile menu animation
  useEffect(() => {
    if (!mobileMenuRef.current || !overlayRef.current) return;

    const menu = mobileMenuRef.current;
    const overlay = overlayRef.current;

    if (mobileOpen) {
      // Open animation
      gsap.set([menu, overlay], { display: 'block' });
      const tl = gsap.timeline();
      tl.fromTo(
        overlay,
        { opacity: 0 },
        { opacity: 1, duration: reducedMotion ? 0 : 0.25, ease: 'power2.out' }
      ).fromTo(
        menu,
        { x: '100%' },
        { x: '0%', duration: reducedMotion ? 0 : 0.35, ease: 'power3.out' },
        '<'
      );
      return () => { tl.kill(); };
    } else {
      // Close animation
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set([menu, overlay], { display: 'none' });
        }
      });
      tl.to(menu, {
        x: '100%',
        duration: reducedMotion ? 0 : 0.3,
        ease: 'power3.in'
      }).to(
        overlay,
        { opacity: 0, duration: reducedMotion ? 0 : 0.2, ease: 'power2.in' },
        reducedMotion ? '<' : '<0.1'
      );
      return () => { tl.kill(); };
    }
  }, [mobileOpen, reducedMotion]);

  return (
    <header
      data-navbar
      className="fixed z-50 w-full top-0 left-0 pt-3 flex justify-center items-center min-h-[80px] pointer-events-none"
    >
      <Container width="max-w-8xl" className="pointer-events-auto w-full">
        <div
          ref={containerRef}
          className="relative w-full mx-auto border"
          style={{
            width: '100%',
            padding: '12px 16px',
            backgroundColor: 'rgba(255, 255, 255, 0)',
            backdropFilter: 'blur(0px)',
            WebkitBackdropFilter: 'blur(0px)',
            borderColor: 'rgba(255, 255, 255, 0)',
            boxShadow: 'none',
            borderRadius: '0px',
          }}
        >
          {/* 4 dấu + góc hiển thị khi cuộn */}
          <nav className="flex items-center justify-between gap-1 md:gap-4">
            {/* Logo */}
            <div className=" flex items-center justify-center">
              <Link prefetch={false}
                href="/"
                className="flex items-center gap-3 shrink-0 group"
                id="logo-link"
              >
                <CustomImage
                  src="/icons/logo.svg"
                  alt="Vietstrix Team"
                  className="h-11 w-auto object-contain group-hover:scale-105 transition-transform"
                  width={44}
                  height={44}
                  style={{ width: 'auto' }}
                />
              </Link>
              <Link href="/" className={`flex font-semibold transition-colors duration-300 ${scrolled || !isWhiteTextPage ? 'text-main' : 'text-white'}`}>
                <span className="text-base min-[380px]:text-xl leading-none font-semibold uppercase">
                  VIETSTRIX
                </span>
              </Link>
            </div>
            {/* Desktop Nav */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label={vi ? 'Điều hướng chính' : 'Main navigation'}
            >
              {navItems.map((item) => {
                const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                const className = `relative group/link py-2 hover:scale-105 transition-all flex items-center gap-1 px-2 xl:px-3.5 text-sm xl:text-base ${active
                  ? scrolled || !isWhiteTextPage ? 'text-white font-bold bg-main' : 'text-white font-semibold'
                  : scrolled || !isWhiteTextPage
                    ? 'text-main hover:font-bold hover:text-primary-800'
                    : 'text-white hover:font-bold hover:text-primary-200'
                }`;
                if (item.href === '/blogs') {
                  return <BlogMenu key={item.href} groups={groups} className={className} />;
                }
                if (item.href === '/services') {
                  return (
                    <DropdownMenu key={item.href} modal={false}>
                      <DropdownMenuTrigger className={className + ' cursor-pointer'}>
                        {item.label} <ChevronDown size={15} />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-white text-main shadow-lg" sideOffset={10}>
                        {[...services, { label: vi ? 'Tất cả dịch vụ' : 'All services', href: item.href }].map(service => (
                          <DropdownMenuItem key={service.href} asChild className="cursor-pointer px-4 py-3 focus:bg-sky-50">
                            <Link prefetch={false} href={service.href}>{service.label}</Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                }
                return (
                  <Link key={item.href} prefetch={false} href={item.href} className={className}>
                    <span className="relative">
                      {item.label}
                      <span className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${active
                        ? 'w-full bg-current'
                        : `w-0 group-hover/link:w-full ${scrolled || !isWhiteTextPage ? 'bg-main' : 'bg-white'}`
                      }`} />
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-3">
                <LangButton scrolled={scrolled || !isWhiteTextPage} />
                <Link prefetch={false}
                  href="/contact-us"
                  className={`hidden lg:inline-flex items-center border px-5 py-2.5 text-sm font-semibold text-white transition-colors ${scrolled || !isWhiteTextPage ? 'bg-main border-main' : 'border-white hover:bg-white/10'}`}
                >
                  {vi ? 'Liên hệ' : 'Contact us'}
                </Link>
              </div>
              <button
                id="mobile-menu-btn"
                className={`lg:hidden w-11 h-11 flex items-center justify-center cursor-pointer transition-colors duration-300 ${scrolled || !isWhiteTextPage ? 'text-main' : 'text-white'
                  }`}
                aria-label={vi ? 'Mở menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                <Icons.Menu />
              </button>
            </div>
          </nav>
        </div>
      </Container>

      {/* Mobile Menu Overlay */}
      <div
        ref={overlayRef}
        className="lg:hidden fixed inset-0 bg-black/50 z-40 hidden pointer-events-auto"
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Menu Sidebar */}
      <div
        ref={mobileMenuRef}
        className="lg:hidden fixed top-0 right-0 h-full w-[min(360px,92vw)] bg-white shadow-2xl z-50 hidden pointer-events-auto"
        style={{ transform: 'translateX(100%)' }}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-divider">
            <div className="flex items-center gap-2">
              <CustomImage
                src="/icons/logo-cricle.svg"
                alt="Vietstrix Team"
                className="h-8 w-auto"
                width={32}
                height={32}
                style={{ width: 'auto' }}
              />
              <span className="text-lg font-semibold uppercase">VIETSTRIX</span>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-8 h-8 flex items-center justify-center  hover:bg-gray-100"
              aria-label={vi ? 'Đóng menu' : 'Close menu'}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto px-5 py-6">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => {
                const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                if (item.href === '/blogs') {
                  return (
                    <div key={item.href} className={active ? 'bg-primary-50' : ''}>
                      <MobileBlogMenu groups={groups} close={() => setMobileOpen(false)} />
                    </div>
                  );
                }
                return (
                  <div key={item.label} className="flex flex-col">
                    <Link prefetch={false}
                      href={item.href}
                      className={`px-3 py-3 text-[0.95rem] font-medium transition-all ${active
                        ? 'text-main bg-primary-50 font-bold'
                        : 'text-main hover:bg-primary-50'
                        }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {item.href === '/services' && services.map(service => (
                      <Link key={service.href} href={service.href} prefetch={false}
                        className="py-3 pl-7 text-sm text-main hover:bg-sky-50" onClick={() => setMobileOpen(false)}>
                        {service.label}
                      </Link>
                    ))}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Footer Actions */}
          <div className="px-5 py-4 border-t border-divider space-y-3">
            <LangButton />
            <Link prefetch={false}
              href="/contact-us"
              className="block w-full bg-primary-950 text-white text-center px-6 py-2.5  text-[0.85rem] font-bold hover:bg-primary-900 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {vi ? 'Liên hệ' : 'Contact us'}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
