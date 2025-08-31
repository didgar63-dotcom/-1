'use client'

import { useI18n } from '@/lib/i18n'

export default function Footer() {
  const { t } = useI18n()
  return (
    <footer className="mt-20 border-t border-white/40 bg-white/60 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-10 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Didgar Pro — {t('footer_rights')}
      </div>
    </footer>
  )
}
