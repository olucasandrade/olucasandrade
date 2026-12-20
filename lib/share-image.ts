import cards from '@/data/share-cards.json'
import { publicPath } from '@/lib/public-url'

export function shareImage(locale: string, path: string, title: string) {
  const route = publicPath(locale, path).replace(/^\/pt(?=\/|$)/, '')
  const key = `${locale}-${route.replace(/^\//, '').replaceAll('/', '-') || 'home'}`
  const card = Object.prototype.hasOwnProperty.call(cards, key)
    ? cards[key as keyof typeof cards]
    : undefined

  return {
    url: card?.path ?? `/og?${new URLSearchParams({ title, locale, v: '2' })}`,
    alt: card?.alt ?? title,
    width: 1200,
    height: 630,
    type: 'image/png',
  }
}
