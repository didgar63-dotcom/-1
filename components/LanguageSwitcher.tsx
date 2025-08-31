'use client'

import { useI18n } from '@/lib/i18n'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value
    setLocale(next as any)
    const sp = new URLSearchParams(searchParams.toString())
    sp.set('lang', next)
    router.replace(`${pathname}?${sp.toString()}`)
  }

  return (
    <label className="badge">
      <span className="opacity-70">{t('menu_language')}</span>
      <select className="bg-transparent outline-none" onChange={onChange} value={locale}>
        <option value="fa">{t('lang_fa')}</option>
        <option value="en">{t('lang_en')}</option>
        <option value="ar">{t('lang_ar')}</option>
      </select>
    </label>
  )
}
