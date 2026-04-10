import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: 'Jetro Da Costa | Staff Software Engineer',
  description: 'Staff Software Engineer architecting enterprise-grade systems at scale. Expertise in distributed systems, platform engineering, and technical leadership.',
  generator: 'Next.js',
  keywords: ['Jetro Da Costa', 'staff engineer', 'software architect', 'distributed systems', 'platform engineering', 'technical leadership', 'Go', 'TypeScript', 'Kubernetes'],
  authors: [{ name: 'Jetro Da Costa', url: 'https://dacosta.dev' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Jetro Da Costa | Staff Software Engineer',
    description: 'Engineering solutions at scale. Staff Software Engineer specializing in distributed systems and platform architecture.',
    siteName: 'Jetro Da Costa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jetro Da Costa | Staff Software Engineer',
    description: 'Engineering solutions at scale. Staff Software Engineer specializing in distributed systems and platform architecture.',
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
