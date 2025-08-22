import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { I18nProvider } from '@/components/I18nProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ChainPoll Lite',
  description: '소셜 로그인 기반 투표·설문 플랫폼',
  keywords: ['투표', '설문', '카카오', '소셜로그인', 'ChainPoll'],
  authors: [{ name: 'ChainPoll Team' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        {/* 카카오 SDK */}
        <script src="https://developers.kakao.com/sdk/js/kakao.js" async></script>
      </head>
      <body className={inter.className}>
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  )
}
