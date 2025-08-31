'use client'

import React from 'react'
import { useI18n } from '@/lib/i18n'

type Analysis = {
  sentiment: string
  score: number
  flags: string[]
  suggestions: string[]
  verdict: string
}

export default function FactAssistModal({ open, onClose, analysis }: { open: boolean, onClose: () => void, analysis: Analysis | null }) {
  const { t } = useI18n()
  if (!open || !analysis) return null
  return (
    <div className="fixed inset-0 z-40 bg-black/40 flex items-center justify-center p-4">
      <div className="card max-w-2xl w-full bg-white">
        <div className="p-6">
          <h3 className="text-2xl font-bold">{t('verdict')} — {analysis.verdict}</h3>
          <div className="mt-4 grid gap-3">
            <div className="badge">{t('sentiment')}: <b className="ml-2">{analysis.sentiment} ({Math.round(analysis.score*100)/100})</b></div>
            <div>
              <div className="font-semibold mb-1">{t('risk_flags')}:</div>
              <ul className="list-disc pl-6 text-sm">
                {analysis.flags.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-1">{t('suggestions')}:</div>
              <ul className="list-disc pl-6 text-sm">
                {analysis.suggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          </div>
          <div className="mt-6 flex gap-3 justify-end">
            <button onClick={onClose} className="btn btn-ghost">Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}
