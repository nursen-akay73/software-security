import { motion } from 'framer-motion'
import { Lock, ShieldCheck, Activity, Calculator, Hammer, Radar } from 'lucide-react'
import { SSDLC_STAGES } from '../data/curriculum'
import { useI18n } from '../i18n/I18nProvider.jsx'

const cardMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
}

const CIA_KEYS = ['C', 'I', 'A']

export function Overview() {
  const { t, threats, messages: loc } = useI18n()

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8">
      <motion.header
        className="rounded-2xl border border-cyan-500/20 bg-slate-900/60 p-6 shadow-[0_0_60px_-20px_rgba(34,211,238,0.35)]"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">{t('overview.badge')}</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">{t('overview.sdlcTitle')}</h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-300 md:text-base">{t('overview.sdlcSummary')}</p>
      </motion.header>

      <section className="grid gap-4 md:grid-cols-3">
        {CIA_KEYS.map((key, idx) => (
          <motion.article
            key={key}
            className="rounded-xl border border-emerald-500/20 bg-slate-900/70 p-4"
            variants={cardMotion}
            initial="initial"
            animate="animate"
            transition={{ delay: idx * 0.05 }}
          >
            <div className="flex items-center gap-2 text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-wide">
                CIA — {key}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-semibold text-white">{t(`overview.cia.${key}.name`)}</h3>
            <p className="mt-2 text-sm text-slate-300">{t(`overview.cia.${key}.detail`)}</p>
          </motion.article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <motion.article
          className="rounded-xl border border-cyan-500/20 bg-slate-900/70 p-5"
          {...cardMotion}
          initial="initial"
          animate="animate"
        >
          <div className="flex items-center gap-2 text-cyan-300">
            <Calculator className="h-5 w-5" />
            <h2 className="text-lg font-semibold text-white">{t('overview.riskTitle')}</h2>
          </div>
          <p className="mt-3 font-mono text-xl text-cyan-200">{t('overview.riskExpression')}</p>
          <p className="mt-2 text-sm text-slate-300">{t('overview.riskNote')}</p>
        </motion.article>

        <motion.article
          className="rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-slate-900/80 p-5"
          {...cardMotion}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.05 }}
        >
          <div className="flex items-center gap-2 text-emerald-300">
            <Hammer className="h-5 w-5" />
            <h2 className="text-lg font-semibold text-white">{t('overview.costTitle')}</h2>
          </div>
          <p className="mt-3 text-base font-semibold text-emerald-200">{t('overview.costHeadline')}</p>
          <p className="mt-2 text-sm text-slate-200">{t('overview.costBody')}</p>
        </motion.article>
      </section>

      <section className="rounded-xl border border-rose-500/25 bg-slate-900/70 p-5">
        <div className="flex items-center gap-2 text-rose-300">
          <Radar className="h-5 w-5" />
          <h2 className="text-lg font-semibold text-white">{t('overview.threatTitle')}</h2>
        </div>
        <p className="mt-2 text-sm text-slate-300">{t('overview.threatDesc')}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {threats.map((item) => (
            <span
              key={item}
              className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-100"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-950/80 p-5">
        <div className="flex items-center gap-2 text-slate-200">
          <Activity className="h-5 w-5 text-cyan-300" />
          <h2 className="text-lg font-semibold text-white">{t('overview.ssdlcPreviewTitle')}</h2>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-5">
          {SSDLC_STAGES.map((stage) => {
            const meta = loc.ssdlc.stages[stage.id]
            const firstNote = meta?.notes?.[0] ?? ''
            return (
              <div
                key={stage.id}
                className="rounded-lg border border-slate-800 bg-slate-900/80 p-3 text-xs text-slate-300"
              >
                <div className="flex items-center gap-2 text-cyan-200">
                  <Lock className="h-4 w-4" />
                  <span className="font-semibold text-white">{meta?.label}</span>
                </div>
                <p className="mt-2 leading-relaxed">{firstNote}</p>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
