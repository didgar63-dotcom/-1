'use client'

import { useI18n } from '@/lib/i18n'
import clsx from 'clsx'

export default function DashboardPage() {
  const { t, locale } = useI18n()

  const cards = [
    { title: 'Estimated Reach', value: '12,450', note: '+18% vs last week' },
    { title: 'Avg. Sentiment', value: '0.62', note: 'Mostly positive' },
    { title: 'Risk Flags', value: 'Low', note: 'No critical issues' },
  ]

  const tips = [
    'Post between 6–8 PM for your audience.',
    'Add 1–2 authoritative sources to boost trust.',
    'Use a 5–7 word hook in the first line.'
  ]

  return (
    <div className={clsx("mx-auto max-w-6xl px-4 py-10",
      (locale === 'fa' || locale === 'ar') ? "text-right" : "text-left"
    )}>
      <h2 className="text-3xl font-extrabold">{t('dashboard_title')}</h2>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {cards.map((c, i)=>(
          <div key={i} className="card p-5">
            <div className="text-sm opacity-70">{c.title}</div>
            <div className="text-3xl font-extrabold mt-2">{c.value}</div>
            <div className="text-sm text-gray-600 mt-1">{c.note}</div>
          </div>
        ))}
      </div>
      <div className="mt-8 card p-6">
        <div className="font-bold mb-2">Growth Tips</div>
        <ul className="list-disc pl-6 text-sm">
          {tips.map((t,i)=>(<li key={i}>{t}</li>))}
        </ul>
      </div>
    </div>
  )
}
