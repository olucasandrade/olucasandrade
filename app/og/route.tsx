import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const title = (searchParams.get('title')?.trim() || 'Lucas Andrade').slice(0, 120)
  const label = searchParams.get('locale') === 'pt' ? 'Engenharia' : 'Engineering'

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#091611',
          border: '24px solid #173528',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 40,
            fontWeight: 700,
            color: '#ffffff',
          }}
        >
          Lucas Andrade · {label}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: title.length > 72 ? 52 : 72,
            fontWeight: 700,
            color: '#85e5a5',
            lineHeight: 1.2,
            maxWidth: '90%',
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            color: '#9ca3af',
          }}
        >
          olucasandrade.com
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
