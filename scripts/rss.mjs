import { mkdirSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs'
import path from 'path'
import { slug } from 'github-slugger'
import { escape } from 'pliny/utils/htmlEscaper.js'
import siteMetadata from '../data/siteMetadata.js'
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

function writeFeed(directory, rss) {
  mkdirSync(directory, { recursive: true })
  writeFileSync(path.join(directory, 'feed.xml'), rss)
}

function removeWithdrawnTagFeeds(directory, activeTags) {
  mkdirSync(directory, { recursive: true })
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || activeTags.has(entry.name)) continue
    try {
      unlinkSync(path.join(directory, entry.name, 'feed.xml'))
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
  }
}

function generateRSS(config, posts, locale) {
  const published = sortPosts(posts.filter((post) => post.language === locale && !post.draft))
  const directory = directoryPrefix(locale)
  const feed = generateRss(config, published, locale)
  writeFeed(directory, feed)
  if (locale === defaultLocale) writeFeed(path.join('public', locale), feed)

  const tagPosts = new Map()
  for (const post of published) {
    const tags = new Set((post.tags ?? []).map((tag) => slug(tag)).filter(Boolean))
    for (const tag of tags) {
      if (!tagPosts.has(tag)) tagPosts.set(tag, [])
      tagPosts.get(tag).push(post)
    }
  }

  const tagDirectory = path.join(directory, 'tags')
  removeWithdrawnTagFeeds(tagDirectory, tagPosts)
  for (const [tag, entries] of tagPosts) {
    writeFeed(
      path.join(tagDirectory, tag),
      generateRss(config, entries, locale, `tags/${tag}/feed.xml`)
    )
  }
}

export default function rss(posts = allBlogs) {
  for (const locale of [defaultLocale, secondLng]) {
    generateRSS(siteMetadata, posts, locale)
  }
  console.log('RSS feeds generated...')
}
