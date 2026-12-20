import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'
import { maintitle, maindescription } from '@/data/localeMetadata'
import { publicPath, publicUrl } from '@/lib/public-url'
import { translatedRoutes } from '@/lib/translated-routes'
import { LocaleTypes } from './i18n/settings'

interface PageSEOProps {
  title: string
  description?: string
  image?: string
  /** Public path without a locale prefix, e.g. `/projects/pds`. */
  path: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params: { locale: LocaleTypes }
  [key: string]: any
}

export function alternatesFor(locale: string, path: string): Metadata['alternates'] {
  const routes = translatedRoutes[publicPath(locale, path)]
  return {
    canonical: publicUrl(locale, path),
    languages: {
      en: routes?.en && new URL(routes.en, siteMetadata.siteUrl).href,
      pt: routes?.pt && new URL(routes.pt, siteMetadata.siteUrl).href,
      'x-default': routes?.en && new URL(routes.en, siteMetadata.siteUrl).href,
    },
    types: {
      'application/rss+xml': publicUrl(locale, '/feed.xml'),
    },
  }
}

/**
 * Canonical and Open Graph for pages that keep the root layout title.
 * Passing `openGraph` or `alternates` replaces the layout values, so both are set together.
 */
export function canonicalMetadata(locale: LocaleTypes, path = ''): Metadata {
  const url = publicUrl(locale, path)
  return {
    alternates: alternatesFor(locale, path),
    openGraph: {
      title: maintitle[locale],
      description: maindescription[locale],
      url,
      siteName: maintitle[locale],
      images: [siteMetadata.socialBanner],
      locale: locale,
      type: 'website',
    },
  }
}

export function genPageMetadata({
  title,
  description,
  image,
  path,
  params: { locale },
  ...rest
}: PageSEOProps): Metadata {
  const pageDescription = description || maindescription[locale]
  const url = publicUrl(locale, path)

  return {
    title,
    description: pageDescription,
    alternates: alternatesFor(locale, path),
    openGraph: {
      title: `${title} | ${maintitle[locale]}`,
      description: pageDescription,
      url,
      siteName: maintitle[locale],
      images: image ? [image] : [`/og?title=${encodeURIComponent(title)}`],
      locale: locale,
      type: 'website',
    },
    twitter: {
      title: `${title} | ${maintitle[locale]}`,
      description: pageDescription,
      site: siteMetadata.siteUrl,
      creator: siteMetadata.author,
      card: 'summary_large_image',
      images: image ? [image] : [`/og?title=${encodeURIComponent(title)}`],
    },
    ...rest,
  }
}
