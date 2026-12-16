'use client';

import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { trackCtaClick } from '@/utils/analytics';

type StaticRoutePath = '/services' | '/projects' | '/contact-us';

interface CtaLinkProps {
  href: `#${string}` | StaticRoutePath;
  ctaName: string;
  ctaLocation: string;
  className?: string;
  children: ReactNode;
}

/**
 * Tracked CTA link supporting same-page hash anchors and typed next-intl routes.
 */
export function CtaLink({
  href,
  ctaName,
  ctaLocation,
  className,
  children,
}: CtaLinkProps) {
  const handleClick = () => {
    trackCtaClick({ cta_name: ctaName, cta_location: ctaLocation });
  };

  if (href.startsWith('#')) {
    return (
      <a href={href} onClick={handleClick} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href as StaticRoutePath}
      onClick={handleClick}
      className={className}
    >
      {children}
    </Link>
  );
}
