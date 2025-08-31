'use client'

import React from 'react'
import { useI18n } from '@/lib/i18n'
import FactAssistModal from '@/components/FactAssistModal'
import { useRouter, useSearchParams } from 'next/navigation'
import clsx from 'clsx'

export default function CreatePage() {
  const { t, locale } = useI18n()
  const [text, setText] = React.useState('')
  const [analysis, setAnalysis] = React.useState<any>(null)
  const [open, setOpen] = React.useState(false)
  const sp = useSearchParams()
  const langParam = (sp.get('lang') || locale) as 'fa'|'en'|'ar'

  async function analyze() {
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ text, lang: langParam })
    })
    const data = await res.json()
    setAnalysis(data)
    setOpen(true)
  }

  return (
    <div className={clsx("mx-auto max-w-3xl px-4 py-10",
      (locale === 'fa' || locale === 'ar') ? "text-right" : "text-left"
    )}>
      <h2 className="text-3xl font-extrabold">{t('create_title')}</h2>
      <div className="mt-6 card p-4">
        <textarea
          value={text}
          onChange={(e)=>setText(e.target.value)}
          rows={8}
          placeholder={t('textarea_placeholder')}
          className="w-full"
        />
        <div className={clsx("mt-4 flex justify-end",
          (locale === 'fa' || locale === 'ar') ? "flex-row-reverse" : "flex-row"
        )}>
          <button className="btn btn-primary" onClick={analyze}>{t('analyze')}</button>
        </div>
      </div>
      <FactAssistModal open={open} onClose={()=>setOpen(false)} analysis={analysis} />
    </div>
  )
}
