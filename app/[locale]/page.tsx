import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs, allProjects } from 'contentlayer/generated'
import Link from '@/components/mdxcomponents/Link'
import { publicPath } from '@/lib/public-url'
import FeaturedLayout from '@/layouts/FeaturedLayout'
import HeroSection from '@/components/home/HeroSection'
import GitHubActivity from '@/components/home/GitHubActivity'
import ExperienceSummary from '@/components/home/ExperienceSummary'
import ContentSplit from '@/components/home/ContentSplit'
import { Metadata } from 'next'
import { LocaleTypes } from './i18n/settings'
import { canonicalMetadata } from './seo'

interface PageProps {
  params: Promise<{
    locale: LocaleTypes
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  return canonicalMetadata(locale)
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params

  const sortedPosts = sortPosts(allBlogs)
  const posts = allCoreContent(sortedPosts)
  const filteredPosts = posts.filter((p) => p.language === locale)
  const hasFeaturedPosts = filteredPosts.filter((p) => p.featured === true)

  const featuredSlugs = ['kaptanto', 'sdpd', 'you-just-need-postgres', 'vulto']
  const projects = featuredSlugs.flatMap((slug) =>
    allProjects.filter(
      (project) => project.slug === slug && project.language === locale && !project.draft
    )
  )

  return (
    <>
      <HeroSection />
      <section className="py-8">
        <h2 className="mb-3 text-xl font-bold">
          {locale === 'pt' ? 'Projetos em destaque' : 'Featured projects'}
        </h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                className="text-primary-600 underline dark:text-primary-400"
                href={publicPath(locale, `/projects/${project.slug}`)}
              >
                {project.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {hasFeaturedPosts.length > 0 && (
        <FeaturedLayout posts={hasFeaturedPosts} params={{ locale }} />
      )}
      <ExperienceSummary />
      <ContentSplit posts={filteredPosts} locale={locale} />
      <GitHubActivity locale={locale} />
    </>
  )
}
