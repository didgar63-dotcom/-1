import { NextResponse } from 'next/server'

// Simple lexicon-based analyzer for demo.
const lexicons: Record<string, {pos: string[], neg: string[], banned: string[]}> = {
  en: {
    pos: ['great','good','excellent','amazing','love','wonderful','awesome','fast','secure','helpful'],
    neg: ['bad','hate','awful','terrible','slow','bug','broken','fake','scam','angry'],
    banned: ['idiot','stupid','nonsense','trash']
  },
  fa: {
    pos: ['عالی','خوب','کم‌نظیر','بی‌نظیر','دوست‌داشتنی','سریع','امن','مفید','حرفه‌ای','باکیفیت'],
    neg: ['بد','ضعیف','افتضاح','خراب','کند','فیک','کلاه‌برداری','عصبانی','نفرت'],
    banned: ['احمق','چرت','مزخرف','بی‌شعور']
  },
  ar: {
    pos: ['رائع','جيد','ممتاز','سريع','آمن','مفيد','احترافي','جميل'],
    neg: ['سيء','بطيء','مزيف','احتيال','مزعج','غضب','فاشل'],
    banned: ['غبي','تافه','قمامة']
  }
}

function scoreSentiment(text: string, lang: 'fa'|'en'|'ar') {
  const lx = lexicons[lang] || lexicons['en']
  const lower = text.toLowerCase()
  let score = 0
  lx.pos.forEach(w => { if(lower.includes(w.toLowerCase())) score += 1 })
  lx.neg.forEach(w => { if(lower.includes(w.toLowerCase())) score -= 1 })
  const sentiment = score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral'
  return { sentiment, score }
}

function detectFlags(text: string, lang: 'fa'|'en'|'ar') {
  const lx = lexicons[lang] || lexicons['en']
  const lower = text.toLowerCase()
  const flags: string[] = []

  // Banned words
  lx.banned.forEach(w => { if(lower.includes(w.toLowerCase())) flags.push('Contains abusive language') })

  // Unverified claim patterns (very naive)
  const claimPatterns = [
    /breaking|فوری|عاجل/gi,
    /confirmed|تایید شد|مؤكد/gi,
    /everyone knows|همه می‌دانند|الجميع يعلم/gi
  ]
  if (claimPatterns.some(rx => rx.test(text))) {
    flags.push('Potential unverified claim — add source')
  }

  // Numbers without source
  if (/[0-9]{2,}/.test(text)) {
    flags.push('Contains statistics — cite a source')
  }

  // External links check (missing)
  if (!/https?:\/\//i.test(text)) {
    flags.push('No external source link detected')
  }

  return flags
}

function suggestionsFrom(text: string, lang: 'fa'|'en'|'ar', sentimentScore: number) {
  const s: string[] = []
  s.push('Add 1–2 credible sources to improve trust.')
  if (sentimentScore < 0) s.push('Consider a constructive tone to reduce audience churn.')
  s.push('Use a clear 5–7 word hook in the first line.')
  s.push('Add a relevant image or short clip.')
  return s
}

export async function POST(req: Request) {
  const body = await req.json()
  const text = String(body.text || '')
  const lang = (body.lang || 'en') as 'fa'|'en'|'ar'
  const { sentiment, score } = scoreSentiment(text, lang)
  const flags = detectFlags(text, lang)
  const suggestions = suggestionsFrom(text, lang, score)
  const verdict = flags.length > 0 ? 'Warning' : 'Looks OK'
  return NextResponse.json({ sentiment, score, flags, suggestions, verdict })
}
