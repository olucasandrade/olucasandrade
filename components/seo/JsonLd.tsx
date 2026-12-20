import siteMetadata from '@/data/siteMetadata'
import { LocaleTypes } from 'app/[locale]/i18n/settings'

type JsonLdType = 'website' | 'person' | 'blogPosting' | 'breadcrumb'

interface JsonLdProps {
  type: JsonLdType
  locale: LocaleTypes
  data?: Record<string, unknown>
}

function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteMetadata.title,
    url: siteMetadata.siteUrl,
    description: siteMetadata.description,
  }
}

const authorUrl = `${siteMetadata.siteUrl}/about/lucas-andrade`
const authorId = `${authorUrl}#person`

function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': authorId,
    name: siteMetadata.author,
    jobTitle: 'Fullstack Engineer',
    worksFor: {
      '@type': 'Organization',
      name: 'Percona',
    },
    url: authorUrl,
    sameAs: [siteMetadata.github, siteMetadata.linkedin, siteMetadata.twitter].filter(Boolean),
    image: `${siteMetadata.siteUrl}/static/images/avatar.png`,
  }
}

function getBlogPostingSchema(data: Record<string, unknown>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: data.title,
    datePublished: data.datePublished,
    dateModified: data.dateModified,
    description: data.description,
    image: data.image || `${siteMetadata.siteUrl}${siteMetadata.socialBanner}`,
    url: data.url,
    inLanguage: data.language,
    author: data.authors,
    publisher: { '@id': authorId },
  }
}

function getBreadcrumbSchema(data: Record<string, unknown>) {
  const items = data.items as Array<{ name: string; url: string }>
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export default function JsonLd({ type, locale, data = {} }: JsonLdProps) {
  let schema: Record<string, unknown>

  switch (type) {
    case 'website':
      schema = getWebsiteSchema()
      break
    case 'person':
      schema = getPersonSchema()
      break
    case 'blogPosting':
      schema = getBlogPostingSchema(data)
      break
    case 'breadcrumb':
      schema = getBreadcrumbSchema(data)
      break
    default:
      return null
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  )
}
