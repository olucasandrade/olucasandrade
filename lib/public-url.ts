import siteMetadata from '@/data/siteMetadata'
import { fallbackLng } from 'app/[locale]/i18n/locales'

/**
 * Absolute URL for a public page.
 * The default locale is unprefixed (`/projects/pds`), matching middleware.
 * Relative metadata such as `./` resolves against the internal `/en/...` route,
 * which redirects, so canonical and og:url must use this helper.
 */
export function publicPath(locale: string, path = ''): string {
  const suffix = path === '/' || !path ? '' : path.startsWith('/') ? path : `/${path}`
  const prefix = locale === fallbackLng ? '' : `/${locale}`
  return `${prefix}${suffix}` || '/'
}

export function publicUrl(locale: string, path = ''): string {
  return new URL(publicPath(locale, path), siteMetadata.siteUrl).href
}
