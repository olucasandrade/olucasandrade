import siteMetadata from '@/data/siteMetadata'
import { fallbackLng } from 'app/[locale]/i18n/locales'

/**
 * Absolute URL for a public page.
 * The default locale is unprefixed (`/projects/pds`), matching middleware.
 * Relative metadata such as `./` resolves against the internal `/en/...` route,
 * which redirects, so canonical and og:url must use this helper.
 */
export function publicUrl(locale: string, path = ''): string {
  let suffix = path
  if (!suffix || suffix === '/') suffix = ''
  else if (!suffix.startsWith('/')) suffix = `/${suffix}`

  const prefix = locale === fallbackLng ? '' : `/${locale}`
  return `${siteMetadata.siteUrl}${prefix}${suffix}`
}
