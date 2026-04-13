import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FlipHorizontal2, Shuffle as ShuffleIcon } from 'lucide-react'
import { FLASHCARDS } from '../data/flashcards'
import { shuffle } from '../lib/shuffle'
import { useI18n } from '../i18n/I18nProvider.jsx'

export function FlashcardDeck() {
  const { t, lang } = useI18n()
  const [order, setOrder] = useState(() => shuffle(FLASHCARDS))
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const raw = order[index % order.length]

  const card = useMemo(() => {
    if (lang !== 'tr' || !raw.tr) return raw
    return {
      ...raw,
      term: raw.tr.term,
      stage: raw.tr.stage,
      hint: raw.tr.hint,
    }
  }, [raw, lang])

  const next = () => {
    setFlipped(false)
    setIndex((i) => (i + 1) % order.length)
  }

  const reshuffle = () => {
    setFlipped(false)
    setOrder(shuffle(FLASHCARDS))
    setIndex(0)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">{t('flash.kicker')}</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{t('flash.title')}</h2>
          <p className="mt-2 text-sm text-slate-400">{t('flash.subtitle')}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={reshuffle}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100 hover:border-cyan-400/60"
          >
            <ShuffleIcon className="h-4 w-4" />
            {t('flash.shuffle')}
          </button>
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-100 hover:bg-emerald-500/20"
          >
            {t('flash.next')}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-xl [perspective:1200px]">
        <motion.button
          type="button"
          layout
          onClick={() => setFlipped((v) => !v)}
          className="relative h-64 w-full rounded-2xl border border-slate-800 bg-slate-900/80 text-left shadow-[0_0_60px_-20px_rgba(34,211,238,0.45)]"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 190, damping: 22 }}
        >
          <div className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-6 [backface-visibility:hidden]">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              <FlipHorizontal2 className="h-4 w-4 text-cyan-300" />
              {t('flash.front')}
            </div>
            <p className="font-mono text-lg text-cyan-100 md:text-xl">{card.front}</p>
            <p className="text-xs text-slate-500">{card.hint}</p>
          </div>

          <div
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-emerald-500/30 bg-emerald-950/40 p-6 [backface-visibility:hidden]"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-200">
              {t('flash.back')}
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-emerald-200/80">{t('flash.answer')}</p>
              <p className="mt-2 font-mono text-base text-emerald-50 md:text-lg">
                {card.term} <span className="text-emerald-300/80">|</span> {card.stage}
              </p>
            </div>
            <p className="text-[11px] text-slate-400">{t('flash.flipHint')}</p>
          </div>
        </motion.button>
      </div>
    </div>
  )
}
