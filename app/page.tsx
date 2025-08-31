'use client'

import { useI18n } from '@/lib/i18n'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import clsx from 'clsx'

export default function LandingPage() {
  const { t, locale } = useI18n()
  const sp = useSearchParams()
  const langParam = sp.get('lang') || locale

  return (
    <section className="relative">
      <div className="absolute inset-0 -z-10 bg-brand-gradient opacity-10" />
      <div className={clsx("mx-auto max-w-6xl px-4 py-16 md:py-24",
        (locale === 'fa' || locale === 'ar') ? "text-right" : "text-left"
      )}>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 badge mb-4">
              <Image src="/logo.svg" width={20} height={20} alt="logo"/>
              <span className="font-semibold">Didgar Pro</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              <span className="text-gradient">{t('brand')}</span>
            </h1>
            <p className="mt-4 text-lg text-gray-700">
              {t('tagline')}
            </p>
            <div className={clsx("mt-8 flex gap-3",
              (locale === 'fa' || locale === 'ar') ? "flex-row-reverse" : "flex-row"
            )}>
              <Link className="btn btn-primary" href={`/create?lang=${langParam}`}>{t('cta_try')}</Link>
              <Link className="btn btn-ghost" href={`/dashboard?lang=${langParam}`}>{t('cta_dashboard')}</Link>
            </div>
            <div className="mt-10 grid sm:grid-cols-3 gap-3">
              <div className="card p-4">
                <div className="font-bold">{t('feature_factassist')}</div>
                <div className="text-sm text-gray-600 mt-1">Modal warns on unverified claims before publishing.</div>
              </div>
              <div className="card p-4">
                <div className="font-bold">{t('feature_creator')}</div>
                <div className="text-sm text-gray-600 mt-1">Smart prompts & templates to grow your business.</div>
              </div>
              <div className="card p-4">
                <div className="font-bold">{t('feature_privacy')}</div>
                <div className="text-sm text-gray-600 mt-1">You choose what to share — always.</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="card p-6">
              <Image src="/logo.svg" alt="preview" width={96} height={96} className="mx-auto"/>
              <div className="mt-6 text-center text-sm text-gray-600">
                Ultra-clean UI. RTL-ready. Three languages. Vercel-ready.
              </div>
              <div className="mt-4 h-2 rounded-full bg-gradient-to-r from-brand-600 to-purple-600 w-2/3 mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
