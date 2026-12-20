import { allAuthors, allBlogs, allProjects, allVideos } from 'contentlayer/generated'
import type { LocaleTypes } from 'app/[locale]/i18n/settings'
import { publicPath } from './public-url'

export type LocalizedRoutes = Partial<Record<LocaleTypes, string>>

const groups = new Map<string, LocalizedRoutes>()
const add = (key: string, locale: LocaleTypes, path: string) => {
  const group = groups.get(key) ?? {}
  if (group[locale]) throw new Error(`Duplicate ${locale} translation for ${key}`)
  group[locale] = publicPath(locale, path)
  groups.set(key, group)
}

for (const locale of ['en', 'pt'] as const) {
  for (const path of [
    '/',
    '/blog',
    '/projects',
    '/experience',
    '/terminal',
    ...(allVideos.length ? ['/videos'] : []),
  ]) {
    add(path, locale, path)
  }
}

for (const post of allBlogs.filter((post) => !post.draft)) {
  add(
    `article:${post.translationKey || `${post.language}/${post.slug}`}`,
    post.language as LocaleTypes,
    `/blog/${post.slug}`
  )
}
for (const author of allAuthors) {
  add(`/about/${author.slug}`, author.language as LocaleTypes, `/about/${author.slug}`)
}
for (const project of allProjects.filter((project) => !project.draft)) {
  add(`/projects/${project.slug}`, project.language as LocaleTypes, `/projects/${project.slug}`)
}

export const translatedRoutes: Record<string, LocalizedRoutes> = Object.fromEntries(
  [...groups.values()].flatMap((group) => Object.values(group).map((path) => [path, group]))
)
