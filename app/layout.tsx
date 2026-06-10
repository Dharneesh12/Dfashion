import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/ThemeProvider'
import { AppSessionProvider } from '@/components/SessionProvider'
import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata: Metadata = {
  title: 'DÉVO Dress – Premium Fashion Store',
  description: 'Shop the finest dresses, ethnic wear, party wear and casual collections at DÉVO Dress. Where elegance meets everyday.',
  keywords: 'devo dress, fashion, ethnic wear, party wear, women fashion, indian fashion',
  openGraph: {
    title: 'DÉVO Dress – Premium Fashion Store',
    description: 'Curated fashion for the modern Indian woman.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <AppSessionProvider>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-gold)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.875rem',
                },
              }}
            />
          </AppSessionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
