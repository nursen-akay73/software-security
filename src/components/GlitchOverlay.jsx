import { motion, AnimatePresence } from 'framer-motion'
import { useI18n } from '../i18n/I18nProvider.jsx'

export function GlitchOverlay({ active }) {
  const { t } = useI18n()

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-40 mix-blend-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="glitch-active absolute inset-0 bg-gradient-to-br from-rose-500/25 via-transparent to-cyan-400/20" />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(15,23,42,0.35) 2px, rgba(15,23,42,0.35) 4px)',
            }}
          />
          <div className="chromatic absolute inset-0 text-center text-6xl font-black uppercase tracking-[0.6em] text-white/10">
            {t('glitch.word')}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
