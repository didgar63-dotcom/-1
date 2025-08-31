'use client'

import React from 'react'
import fa from './dictionaries/fa.json'
import en from './dictionaries/en.json'
import ar from './dictionaries/ar.json'

type Locale = 'fa' | 'en' | 'ar'

const dicts: Record<Locale, Record<string, string>> = { fa, en, ar }

export const I18nContext = React.createContext({
  locale: 'fa' as Locale,
  t: (k: string) => k,
  setLocale: (_l: Locale) => {}
})

export function I18nProvider({ initialLocale, children }: { initialLocale: Locale, children: React.ReactNode }) {
  const [locale, setLocale] = React.useState<Locale>(initialLocale)
  const t = React.useCallback((k: string) => {
    const d = dicts[locale] || {}
    return d[k] || k
  }, [locale])
  return <I18nContext.Provider value={{ locale, t, setLocale }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return React.useContext(I18nContext)
}
