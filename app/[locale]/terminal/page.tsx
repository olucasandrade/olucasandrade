import { Metadata } from 'next'
import { createTranslation } from '../i18n/server'
import { LocaleTypes } from '../i18n/settings'
import { genPageMetadata } from '../seo'
import Terminal from '@/components/terminal/Terminal'

interface TerminalPageProps {
  params: Promise<{ locale: LocaleTypes }>
}

export async function generateMetadata({ params }: TerminalPageProps): Promise<Metadata> {
  const { locale } = await params
  return genPageMetadata({
    title: locale === 'pt' ? 'Terminal interativo' : 'Interactive terminal',
    description:
      locale === 'pt'
        ? 'Explore os projetos e artigos de Lucas Andrade em um terminal interativo.'
        : 'Explore Lucas Andrade’s projects and articles in an interactive browser terminal.',
    path: '/terminal',
    params: { locale },
  })
}

export default async function TerminalPage({ params }: TerminalPageProps) {
  const { locale } = await params
  const { t } = await createTranslation(locale, 'terminal')

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pb-8 pt-6 md:space-y-5">
        <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-heading-50 dark:text-heading-400 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
          {t('title')}
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">{t('subtitle')}</p>
      </div>
      <div className="pt-8">
        <Terminal />
      </div>
    </div>
  )
}
