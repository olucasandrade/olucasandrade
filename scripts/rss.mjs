import { writeFileSync, mkdirSync } from 'fs'
import path from 'path'
import { slug } from 'github-slugger'
import { escape } from 'pliny/utils/htmlEscaper.js'
import siteMetadata from '../data/siteMetadata.js'
import tagData from '../app/[locale]/tag-data.json' with { type: 'json' }
import { allBlogs } from '../.contentlayer/generated/index.mjs'
import { sortPosts } from 'pliny/utils/contentlayer.js'

import localeConfig from '../app/[locale]/i18n/locales.js'

const { fallbackLng: defaultLocale, secondLng } = localeConfig

const generateRssItem = (config, post, locale) => `
  <item>
    <guid>${config.siteUrl}${defaultLocale === locale ? '' : '/' + locale}/blog/${post.slug}</guid>
    <title>${escape(post.title)}</title>
    <link>${config.siteUrl}${defaultLocale === locale ? '' : '/' + locale}/blog/${post.slug}</link>
    ${post.summary ? `<description>${escape(post.summary)}</description>` : ''}
    ${post.date ? `<pubDate>${new Date(post.date).toUTCString()}</pubDate>` : ''}
    <author>${config.email} (${config.author})</author>
    ${post.tags ? post.tags.map((t) => `<category>${escape(t)}</category>`).join('') : ''}
  </item>
`

const generateRss = (config, posts, locale, page = 'feed.xml') => `
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
      <title>${escape(config.title)}</title>
      <link>${config.siteUrl}${defaultLocale === locale ? '' : '/' + locale}/blog</link>
      <description>${escape(config.description)}</description>
      <language>${locale}</language>
      <managingEditor>${config.email} (${config.author})</managingEditor>
      <webMaster>${config.email} (${config.author})</webMaster>
      ${posts.length > 0 ? `<lastBuildDate>${new Date(posts[0].date).toUTCString()}</lastBuildDate>` : ''}
      <atom:link href="${config.siteUrl}/${defaultLocale === locale ? '' : locale + '/'}${page}" rel="self" type="application/rss+xml"/>
      ${posts.map((post) => generateRssItem(config, post, locale)).join('')}
    </channel>
  </rss>
`

function directoryPrefix(locale) {
  return path.join('public', locale === defaultLocale ? '' : locale)
}

async function generateRSS(config, allBlogs, locale, page = 'feed.xml') {
  const filteredPosts = allBlogs.filter((post) => post.language === locale)
  const publishPosts = filteredPosts.filter((post) => post.draft !== true)

  // RSS for blog posts
  if (publishPosts.length > 0) {
    const rss = generateRss(config, sortPosts(publishPosts), locale, page)
    const directoryPath = directoryPrefix(locale)
    mkdirSync(directoryPath, { recursive: true }) // Create the directory if it doesn't exist
    writeFileSync(path.join(directoryPath, page), rss)
    if (locale === defaultLocale) {
      const legacyPath = path.join('public', locale)
      mkdirSync(legacyPath, { recursive: true })
      writeFileSync(path.join(legacyPath, page), rss)
    }
  }

  // RSS for tag-specific posts
  for (const tag of Object.keys(tagData[locale] ?? {})) {
    const filteredTagPosts = publishPosts.filter((post) =>
      post.tags.map((t) => slug(t)).includes(tag)
    )
    if (filteredTagPosts.length > 0) {
      const rss = generateRss(config, sortPosts(filteredTagPosts), locale, `tags/${tag}/${page}`)
      const rssPath = path.join(directoryPrefix(locale), 'tags', tag)
      mkdirSync(rssPath, { recursive: true }) // Create the directory if it doesn't exist
      writeFileSync(path.join(rssPath, page), rss)
    }
  }
}

const rss = async () => {
  const locales = [defaultLocale, secondLng]
  for (const locale of locales) {
    await generateRSS(siteMetadata, allBlogs, locale)
  }
  console.log('RSS feeds generated...')
}

export default rss
