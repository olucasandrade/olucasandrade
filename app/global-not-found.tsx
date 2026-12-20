import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: '404 · Lucas Andrade' }

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main>
          <h1>Page not found</h1>
          <Link href="/">English homepage</Link>
          <p lang="pt">
            <Link href="/pt">Página inicial em português</Link>
          </p>
        </main>
      </body>
    </html>
  )
}
