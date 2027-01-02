import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextRequest, NextResponse } from 'next/server';

const intlMiddleware = createMiddleware(routing);

// A localized slug does not imply an equivalent URL in the other language.
const contentMiddleware = createMiddleware({
  ...routing,
  alternateLinks: false,
});

export default function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';

  // Redirect non-www to www (vietstrix.com -> www.vietstrix.com)
  if (host === 'vietstrix.com') {
    const url = request.nextUrl.clone();
    url.host = 'www.vietstrix.com';
    url.protocol = 'https:'; // Force HTTPS on redirect
    return NextResponse.redirect(url, 301);
  }

  const { pathname } = request.nextUrl;
  if (/\/(?:\[|%5b)(?:cate-slug|slug)(?:\]|%5d)(?:\/|$)/i.test(pathname)) {
    return new NextResponse('Not Found', { status: 404 });
  }
  if (/^\/(?:(?:en|vi)\/)?(?:blogs|bai-viet|projects|du-an)\//.test(pathname)) {
    return contentMiddleware(request);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|templates|share|test|3d|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|ico|woff|woff2|ttf|otf|html|xls|xml|txt|glb|gltf|bin)).*)',
  ],
};
