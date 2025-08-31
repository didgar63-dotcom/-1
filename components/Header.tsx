'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useI18n } from '@/lib/i18n'
import LanguageSwitcher from './LanguageSwitcher'
import clsx from 'clsx'

export default function Header() {
  const { t, locale } = useI18n()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const langParam = searchParams.get('lang') || locale
  const linkWithLang = (href: string) => `${href}?lang=${langParam}`

  return (
    <header className="sticky top-0 z-30 bg-white/70 backdrop-blur border-b border-white/40">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
        <Link href={linkWithLang('/')} className="flex items-center gap-3">
          <Image src="/logo.svg" alt="Didgar Pro" width={32} height={32} />
          <span className="font-extrabold text-xl text-gradient">Didgar Pro</span>
        </Link>
        <nav className={clsx("flex items-center gap-2 sm:gap-4",
          locale === 'fa' || locale === 'ar' ? "flex-row-reverse" : "flex-row"
        )}>
          <Link className="btn btn-ghost" href={linkWithLang('/create')}>{t('menu_create')}</Link>
          <Link className="btn btn-ghost" href={linkWithLang('/dashboard')}>{t('menu_dashboard')}</Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  )
}
