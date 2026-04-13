import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GitBranch, ChevronRight } from 'lucide-react'
import { SSDLC_STAGES } from '../data/curriculum'
import { useI18n } from '../i18n/I18nProvider.jsx'

export function SSDLCVisualizer() {
  const { t, messages: loc } = useI18n()
  const [activeId, setActiveId] = useState(SSDLC_STAGES[1].id)

  const active = SSDLC_STAGES.find((s) => s.id === activeId) ?? SSDLC_STAGES[0]
  const activeMeta = loc.ssdlc.stages[active.id]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">{t('ssdlc.kicker')}</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">{t('ssdlc.title')}</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {t('ssdlc.introPrefix')}{' '}
          <span className="text-emerald-300">{t('overview.costHeadline')}</span>.
        </p>
      </header>

      <div className="relative overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
        <div className="flex min-w-[720px] items-center gap-2">
          {SSDLC_STAGES.map((stage, idx) => {
            const selected = stage.id === activeId
            const meta = loc.ssdlc.stages[stage.id]
            return (
              <div key={stage.id} className="flex flex-1 items-center gap-2">
                <motion.button
                  type="button"
                  layout
                  onClick={() => setActiveId(stage.id)}
                  className={[
                    'relative flex-1 rounded-xl border px-3 py-3 text-left text-xs transition',
                    selected
                      ? 'border-cyan-400 bg-cyan-500/10 text-cyan-50 shadow-[0_0_35px_-10px_rgba(34,211,238,0.9)]'
                      : 'border-slate-800 bg-slate-950/70 text-slate-200 hover:border-cyan-500/40',
                  ].join(' ')}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    <GitBranch className="h-3.5 w-3.5 text-cyan-300" />
                    {meta?.short}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white">{meta?.label}</p>
                  {selected ? (
                    <motion.span
                      layoutId="ssdlc-pill"
                      className="mt-2 inline-flex rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200"
                    >
                      {t('ssdlc.active')}
                    </motion.span>
                  ) : null}
                </motion.button>
                {idx < SSDLC_STAGES.length - 1 ? (
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-600" aria-hidden />
                ) : null}
              </div>
            )
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.section
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/80 p-6"
        >
          <h3 className="text-lg font-semibold text-white">
            {activeMeta?.label} {t('ssdlc.focusSuffix')}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            {(activeMeta?.notes ?? []).map((note) => (
              <li key={note} className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </AnimatePresence>
    </div>
  )
}
