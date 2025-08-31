import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { I18nProvider } from '@/lib/i18n'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Didgar Pro — MVP',
  description: 'AI mega‑platform for creation, insight & growth — MVP',
}

export default function RootLayout({
  children,
  params
}: {
  children: React.ReactNode,
  params: any
}) {
  // We read lang from search params on the client in header.
  // For SSR attributes on <html>, default to 'fa' (can be updated client-side).
  const lang = 'fa'
  const dir = (lang === 'fa' || lang === 'ar') ? 'rtl' : 'ltr'
  return (
    <html lang={lang} dir={dir}>
      <body>
        <I18nProvider initialLocale={lang as any}>
          <Header />
          <main>{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  )
}
