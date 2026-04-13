import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Grid3x3, Info } from 'lucide-react'
import { actionForCell, riskScore } from '../data/riskMatrix'
import { useI18n } from '../i18n/I18nProvider.jsx'

const axis = [1, 2, 3, 4, 5]

function toneForAction(action) {
  if (action === 'Accept') return 'border-emerald-500/50 bg-emerald-500/10 text-emerald-100'
  if (action === 'Mitigate') return 'border-cyan-500/50 bg-cyan-500/10 text-cyan-50'
  if (action === 'Transfer') return 'border-amber-400/50 bg-amber-400/10 text-amber-50'
  return 'border-rose-500/60 bg-rose-500/10 text-rose-50'
}

export function RiskMatrix() {
  const { t } = useI18n()
  const [cell, setCell] = useState({ likelihood: 3, impact: 3 })

  const summary = useMemo(() => {
    const score = riskScore(cell.likelihood, cell.impact)
    const action = actionForCell(cell.likelihood, cell.impact)
    return { score, action }
  }, [cell])

  const actionLabel = t(`risk.actions.${summary.action}`)

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">{t('risk.kicker')}</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">{t('risk.title')}</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {t('risk.intro')}{' '}
          <span className="font-mono text-cyan-200">{t('overview.riskExpression')}</span>.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="mb-3 flex items-center gap-2 text-xs text-slate-400">
            <Grid3x3 className="h-4 w-4 text-cyan-300" />
            {t('risk.gridHint')}
          </div>
          <div className="grid grid-cols-[auto_repeat(5,minmax(0,1fr))] gap-1 text-[11px] text-slate-500">
            <div />
            {axis.map((i) => (
              <div key={`col-${i}`} className="text-center font-semibold text-slate-300">
                {t('risk.axisImpact')}
                {i}
              </div>
            ))}
            {axis.map((L) => (
              <div key={`row-${L}`} className="contents">
                <div className="flex items-center pr-2 font-semibold text-slate-300">
                  {t('risk.axisLikelihood')}
                  {L}
                </div>
                {axis.map((I) => {
                  const active = cell.likelihood === L && cell.impact === I
                  const score = riskScore(L, I)
                  return (
                    <button
                      key={`${L}-${I}`}
                      type="button"
                      onClick={() => setCell({ likelihood: L, impact: I })}
                      className={[
                        'relative aspect-square rounded-md border text-[11px] font-mono transition',
                        active
                          ? 'border-cyan-400 bg-cyan-500/20 text-cyan-50 shadow-[0_0_25px_-6px_rgba(34,211,238,0.9)]'
                          : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-cyan-500/40',
                      ].join(' ')}
                    >
                      <span className="absolute inset-0 m-auto flex items-center justify-center">
                        {score}
                      </span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        <motion.aside
          layout
          className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-5"
        >
          <div className="flex items-start gap-2 text-xs text-slate-400">
            <Info className="mt-0.5 h-4 w-4 text-cyan-300" />
            <p>{t('risk.asideInfo')}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">{t('risk.selected')}</p>
            <p className="mt-1 font-mono text-lg text-white">
              {t('risk.axisLikelihood')}
              {cell.likelihood} × {t('risk.axisImpact')}
              {cell.impact} = <span className="text-cyan-300">{summary.score}</span>
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">{t('risk.suggested')}</p>
            <motion.div
              key={summary.action + actionLabel}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={[
                'mt-2 inline-flex rounded-full border px-4 py-2 text-sm font-semibold',
                toneForAction(summary.action),
              ].join(' ')}
            >
              {actionLabel}
            </motion.div>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">{t('risk.footer')}</p>
        </motion.aside>
      </div>
    </div>
  )
}
