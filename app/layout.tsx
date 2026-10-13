import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jetro Da Costa | Software Engineer — Platform & Systems',
  description: 'Software Engineer building operational platforms and business workflows with application architecture, data, security, and maintainable systems.',
  generator: 'Next.js',
  keywords: ['Jetro Da Costa', 'software engineer', 'platform engineering', 'systems engineering', 'operational software', 'TypeScript', 'PostgreSQL', 'Supabase', 'RLS'],
  authors: [{ name: 'Jetro Da Costa', url: 'https://dacosta.dev' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Jetro Da Costa | Software Engineer — Platform & Systems',
    description: 'Software Engineer building operational platforms and business workflows with application architecture, data, security, and maintainable systems.',
    siteName: 'Jetro Da Costa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jetro Da Costa | Software Engineer — Platform & Systems',
    description: 'Software Engineer building operational platforms and business workflows with application architecture, data, security, and maintainable systems.',
    creator: '@jetrodacosta',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background text-foreground">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
