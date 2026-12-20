import { NextResponse, NextRequest } from 'next/server'
import { locales } from 'app/[locale]/i18n/settings'
import { fallbackLng } from 'app/[locale]/i18n/locales'

// Root files are served directly. Nested assets remain outside locale routing.
const rootFiles = new Set(['/feed.xml', '/llms.txt', '/robots.txt', '/rss.xml'])

export function middleware(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const pathname = request.nextUrl.pathname

  if (pathname !== '/sitemap.xml' && /^\/[^/]+\.[^/]+$/.test(pathname)) {
    if (rootFiles.has(pathname)) return NextResponse.next()
    return new NextResponse('Not found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  // Check if the default locale is in the pathname
  if (pathname.startsWith(`/${fallbackLng}/`) || pathname === `/${fallbackLng}`) {
    // e.g. incoming request is /en/about
    // The new URL is now /about
    // 308: /en is not a public URL, so the redirect is permanent.
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(fallbackLng.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }

  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  )

  // The sitemap lives under the locale layout and needs the same rewrite as pages.
  if (pathnameIsMissingLocale) {
    // We are on the default locale
    // Rewrite so Next.js understands

    // e.g. incoming request is /about
    // Tell Next.js it should pretend it's /en/about
    const url = request.nextUrl.clone()
    url.pathname = `/${fallbackLng}${pathname}`
    return NextResponse.rewrite(url)
  }
}

export const config = {
  matcher: [
    '/((?!api|static|track|data|css|scripts|og|.*\\..*|_next).*)',
    '/:filename([^/]+\\.[^/]+)',
  ],
}
