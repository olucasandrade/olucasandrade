import { publicPath } from '@/lib/public-url'
import Link from '@/components/mdxcomponents/Link'
import { Metadata } from 'next'
import InfiniteBlogList from '@/components/blog/InfiniteBlogList'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/[locale]/seo'
import { createTranslation } from '../i18n/server'
import { LocaleTypes } from '../i18n/settings'

interface PageProps {
  params: Promise<{
    locale: LocaleTypes
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  return genPageMetadata({
    title: locale === 'pt' ? 'Artigos' : 'Engineering blog',
    description:
      locale === 'pt'
        ? 'Artigos de Lucas Andrade sobre PostgreSQL, sistemas distribuídos e ferramentas de código aberto.'
        : 'Lucas Andrade writes about PostgreSQL, distributed systems and building open-source tools.',
    path: '/blog',
    params: { locale },
  })
}

export default async function BlogPage({ params }: PageProps) {
  const { locale } = await params
  const { t } = await createTranslation(locale, 'home')
  const posts = allCoreContent(sortPosts(allBlogs))
  const filteredPosts = posts.filter((post) => post.language === locale && !post.draft)

  return (
    <>
      <InfiniteBlogList posts={filteredPosts} locale={locale} title={t('all')} />
      <details className="mb-8 space-y-3">
        <summary className="cursor-pointer font-semibold">
          {locale === 'pt' ? 'Arquivo de artigos' : 'Article archive'}
        </summary>
        <ul className="space-y-2 pl-4">
          {filteredPosts.map((post) => (
            <li key={post.slug}>
              <Link className="underline" href={publicPath(locale, `/blog/${post.slug}`)}>
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </>
  )
}
