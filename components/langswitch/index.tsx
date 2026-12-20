import { usePathname } from 'next/navigation'
import Link from 'next/link'
import type { LocalizedRoutes } from '@/lib/translated-routes'
import { useTagStore } from '@/components/util/useTagStore'
import { useLocale } from '@/components/locale/LocaleProvider'
import { locales } from 'app/[locale]/i18n/settings'
import { ChevronDownIcon } from './icon'

const languageNames = { en: 'English', pt: 'Português' }

export default function LangSwitch({
  translatedRoutes,
}: {
  translatedRoutes: Record<string, LocalizedRoutes>
}) {
  const pathname = usePathname()
  const { locale } = useLocale()
  const setSelectedTag = useTagStore((state) => state.setSelectedTag)
  const publicPath = pathname.replace(/^\/en(?:\/|$)/, '/') || '/'
  const destinations = translatedRoutes[publicPath]

  return (
    <details key={publicPath} className="group relative">
      <summary
        aria-label={locale === 'pt' ? 'Idioma' : 'Language'}
        className="inline-flex cursor-pointer list-none rounded-md px-1 py-2 font-bold leading-5 text-gray-700 shadow-sm dark:text-white"
      >
        {locale === 'pt' ? 'Pt' : 'En'}
        <ChevronDownIcon
          aria-hidden="true"
          className="ml-1 mt-1 transition-transform group-open:rotate-180"
        />
      </summary>
      <ul className="absolute right-0 z-50 mt-2 w-32 rounded-md bg-white p-1 shadow-lg ring-1 ring-black ring-opacity-5 dark:bg-gray-800">
        {locales.map((language) => {
          const destination = destinations?.[language]
          return (
            <li key={language} className="text-sm font-medium">
              {language === locale || !destination ? (
                <span
                  aria-current={language === locale ? 'true' : undefined}
                  aria-disabled={!destination && language !== locale ? true : undefined}
                  className="block px-3 py-2 text-gray-500 dark:text-gray-300"
                  lang={language}
                >
                  {languageNames[language]}
                </span>
              ) : (
                <Link
                  href={destination}
                  hrefLang={language}
                  lang={language}
                  onClick={() => setSelectedTag('')}
                  className="block rounded px-3 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600 dark:text-white dark:hover:bg-gray-900 dark:hover:text-primary-300"
                >
                  {languageNames[language]}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </details>
  )
}
