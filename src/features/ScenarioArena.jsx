import { useEffect, useMemo, useState } from 'react'
import confetti from 'canvas-confetti'
import { motion, AnimatePresence } from 'framer-motion'
import { Crosshair, Sparkles, RefreshCw, ShieldAlert } from 'lucide-react'
import { SCENARIOS, TAG_POOLS } from '../data/scenarios'
import { pickOptions } from '../lib/shuffle'
import { GlitchOverlay } from '../components/GlitchOverlay'
import { useI18n } from '../i18n/I18nProvider.jsx'
import { tagLabel } from '../i18n/tagLabels.js'
import { getScenarioCopy } from '../i18n/scenarioLocale.js'

function randomScenario() {
  return SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)]
}

function celebrate() {
  const count = 160
  const defaults = { origin: { y: 0.65 }, zIndex: 3000 }
  confetti({ ...defaults, particleCount: count, spread: 100, ticks: 180, scalar: 1 })
  setTimeout(() => {
    confetti({ ...defaults, particleCount: 80, spread: 130, startVelocity: 45, ticks: 200 })
  }, 120)
}

const GROUP_KEYS = [
  { key: 'threat', poolKey: 'threat' },
  { key: 'vulnerability', poolKey: 'vulnerability' },
  { key: 'prevention', poolKey: 'prevention' },
  { key: 'sdlc', poolKey: 'sdlc' },
]

export function ScenarioArena({ learningMode }) {
  const { t, lang } = useI18n()
  const [scenario, setScenario] = useState(() => randomScenario())
  const [selection, setSelection] = useState({})
  const [status, setStatus] = useState('idle')
  const [glitch, setGlitch] = useState(false)
  const [streak, setStreak] = useState(0)

  const copy = useMemo(() => getScenarioCopy(scenario, lang), [scenario, lang])

  const groups = useMemo(
    () =>
      GROUP_KEYS.map((g) => ({
        ...g,
        label: t(`arena.groups.${g.key}`),
        pool: TAG_POOLS[g.poolKey],
      })),
    [t, lang],
  )

  const options = useMemo(() => {
    const next = {}
    for (const g of groups) {
      next[g.key] = pickOptions(scenario.correct[g.key], g.pool, 5)
    }
    return next
  }, [scenario, groups])

  useEffect(() => {
    setSelection({})
    setStatus('idle')
  }, [scenario])

  const handlePick = (key, value) => {
    if (status === 'success') return
    setSelection((prev) => ({ ...prev, [key]: value }))
  }

  const evaluate = () => {
    const complete = groups.every((g) => selection[g.key])
    if (!complete) return

    const correct = groups.every((g) => selection[g.key] === scenario.correct[g.key])
    if (correct) {
      setStatus('success')
      celebrate()
      if (!learningMode) setStreak((s) => s + 1)
    } else {
      setStatus('fail')
      setGlitch(true)
      setStreak(0)
      window.setTimeout(() => setGlitch(false), 650)
    }
  }

  const nextRound = () => {
    setScenario(randomScenario())
  }

  return (
    <div className="relative mx-auto max-w-5xl px-4 py-8">
      <GlitchOverlay active={glitch} />

      <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">{t('arena.kicker')}</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{t('arena.title')}</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">{t('arena.subtitle')}</p>
        </div>
        <div className="flex items-center gap-3">
          {!learningMode ? (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-100">
              {t('arena.streak')}: <span className="font-mono text-sm font-semibold">{streak}</span>
            </div>
          ) : null}
          <button
            type="button"
            onClick={nextRound}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 hover:border-cyan-400/60"
          >
            <RefreshCw className="h-4 w-4" />
            {t('arena.newScenario')}
          </button>
        </div>
      </div>

      {learningMode ? (
        <p className="mt-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-3 py-2 text-xs text-cyan-100">
          {t('arena.learningHint')}
        </p>
      ) : null}

      <motion.article
        layout
        className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-[0_0_80px_-30px_rgba(244,63,94,0.35)]"
      >
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span className="rounded-full border border-slate-700 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-cyan-200">
            {t('arena.scenarioLabel')} {scenario.id}
          </span>
          <span className="inline-flex items-center gap-1 text-rose-200">
            <Crosshair className="h-3.5 w-3.5" />
            {copy.title}
          </span>
        </div>
        <p className="mt-4 text-base leading-relaxed text-slate-100">{copy.story}</p>

        <div className="mt-8 space-y-6">
          {groups.map((g) => (
            <div key={g.key}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{g.label}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {options[g.key].map((opt) => {
                  const active = selection[g.key] === opt
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handlePick(g.key, opt)}
                      className={[
                        'rounded-full border px-3 py-1.5 text-xs transition',
                        active
                          ? 'border-cyan-400 bg-cyan-500/15 text-cyan-50'
                          : 'border-slate-700 bg-slate-950/60 text-slate-200 hover:border-cyan-500/40',
                      ].join(' ')}
                    >
                      {tagLabel(g.key, opt, lang)}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={evaluate}
            disabled={status === 'success'}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_30px_-6px_rgba(16,185,129,0.9)] hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShieldAlert className="h-4 w-4" />
            {t('arena.submit')}
          </button>
          {status === 'success' ? (
            <motion.span
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/60 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200"
            >
              <Sparkles className="h-4 w-4" />
              {t('arena.badge')}
            </motion.span>
          ) : null}
        </div>
      </motion.article>

      <AnimatePresence>
        {status === 'fail' ? (
          <motion.div
            key="explain"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="mt-6 rounded-xl border border-rose-500/40 bg-rose-950/40 p-5"
          >
            <p className="text-sm font-semibold text-rose-200">{t('arena.correctionTitle')}</p>
            <p className="mt-2 text-sm text-rose-50/90">{copy.explanation}</p>
            <dl className="mt-4 grid gap-2 text-xs text-rose-100/90 md:grid-cols-2">
              <div>
                <dt className="text-rose-300/80">{t('arena.labels.threat')}</dt>
                <dd className="font-mono text-[13px] text-white">
                  {tagLabel('threat', scenario.correct.threat, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-rose-300/80">{t('arena.labels.vulnerability')}</dt>
                <dd className="font-mono text-[13px] text-white">
                  {tagLabel('vulnerability', scenario.correct.vulnerability, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-rose-300/80">{t('arena.labels.prevention')}</dt>
                <dd className="font-mono text-[13px] text-white">
                  {tagLabel('prevention', scenario.correct.prevention, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-rose-300/80">{t('arena.labels.sdlc')}</dt>
                <dd className="font-mono text-[13px] text-white">
                  {tagLabel('sdlc', scenario.correct.sdlc, lang)}
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={nextRound}
              className="mt-4 text-xs font-semibold text-cyan-200 underline-offset-4 hover:underline"
            >
              {t('arena.another')}
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
