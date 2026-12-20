import type { Metadata } from 'next'

export const metadata: Metadata = { title: '404 · Lucas Andrade' }

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main>
          <h1>Page not found</h1>
          <a href="/">English homepage</a>
          <p lang="pt">
            <a href="/pt">Página inicial em português</a>
          </p>
        </main>
      </body>
    </html>
  )
}
