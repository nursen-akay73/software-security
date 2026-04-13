import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BookOpen,
  Crosshair,
  Grid3x3,
  Layers,
  LayoutDashboard,
  Sparkles,
} from 'lucide-react'
import { Overview } from './views/Overview'
import { ScenarioArena } from './features/ScenarioArena'
import { RiskMatrix } from './features/RiskMatrix'
import { SSDLCVisualizer } from './features/SSDLCVisualizer'
import { FlashcardDeck } from './features/FlashcardDeck'
import { useI18n } from './i18n/I18nProvider.jsx'

const TAB_CONFIG = [
  { id: 'overview', icon: LayoutDashboard },
  { id: 'arena', icon: Crosshair },
  { id: 'risk', icon: Grid3x3 },
  { id: 'ssdlc', icon: Layers },
  { id: 'flash', icon: Sparkles },
]

export default function App() {
  const { t, lang, setLang } = useI18n()
  const [mode, setMode] = useState('learning')
  const [tab, setTab] = useState('overview')

  const defaultTabForMode = mode === 'learning' ? 'overview' : 'arena'

  const setModeAndTab = (nextMode) => {
    setMode(nextMode)
    setTab(nextMode === 'learning' ? 'overview' : 'arena')
  }

  const tabs = useMemo(
    () => TAB_CONFIG.map((item) => ({ ...item, label: t(`tabs.${item.id}`) })),
    [t, lang],
  )

  const content = useMemo(() => {
    switch (tab) {
      case 'overview':
        return <Overview key="overview" />
      case 'arena':
        return <ScenarioArena key="arena" learningMode={mode === 'learning'} />
      case 'risk':
        return <RiskMatrix key="risk" />
      case 'ssdlc':
        return <SSDLCVisualizer key="ssdlc" />
      case 'flash':
        return <FlashcardDeck key="flash" />
      default:
        return <Overview key="fallback" />
    }
  }, [tab, mode])

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.12),transparent_55%),radial-gradient(circle_at_bottom,_rgba(244,63,94,0.12),transparent_50%)]" />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col">
        <header className="border-b border-slate-900/80 bg-slate-950/80 px-4 py-4 backdrop-blur">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-cyan-300">
                {t('app.brand')}
              </p>
              <h1 className="mt-1 text-xl font-semibold text-white md:text-2xl">{t('app.title')}</h1>
              <p className="mt-1 text-xs text-slate-400">{t('app.tagline')}</p>
            </div>

            <div className="flex flex-col items-stretch gap-2 md:items-end">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
                <div className="flex items-center gap-1 text-[11px] text-slate-500">
                  <span className="sr-only">{t('app.langLabel')}</span>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={[
                      'rounded-md px-2 py-1 font-semibold transition',
                      lang === 'en'
                        ? 'bg-cyan-500/20 text-cyan-100'
                        : 'text-slate-500 hover:text-slate-300',
                    ].join(' ')}
                    aria-pressed={lang === 'en'}
                  >
                    {t('app.langEn')}
                  </button>
                  <span className="text-slate-600">|</span>
                  <button
                    type="button"
                    onClick={() => setLang('tr')}
                    className={[
                      'rounded-md px-2 py-1 font-semibold transition',
                      lang === 'tr'
                        ? 'bg-cyan-500/20 text-cyan-100'
                        : 'text-slate-500 hover:text-slate-300',
                    ].join(' ')}
                    aria-pressed={lang === 'tr'}
                  >
                    {t('app.langTr')}
                  </button>
                </div>

                <div className="inline-flex rounded-full border border-slate-800 bg-slate-900/80 p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setModeAndTab('learning')}
                    className={[
                      'inline-flex items-center gap-1 rounded-full px-3 py-1 transition',
                      mode === 'learning'
                        ? 'bg-cyan-500/20 text-cyan-50 shadow-[0_0_25px_-8px_rgba(34,211,238,0.9)]'
                        : 'text-slate-400 hover:text-slate-100',
                    ].join(' ')}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {t('app.modeLearning')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setModeAndTab('exam')}
                    className={[
                      'inline-flex items-center gap-1 rounded-full px-3 py-1 transition',
                      mode === 'exam'
                        ? 'bg-rose-500/20 text-rose-50 shadow-[0_0_25px_-8px_rgba(244,63,94,0.9)]'
                        : 'text-slate-400 hover:text-slate-100',
                    ].join(' ')}
                  >
                    <Crosshair className="h-3.5 w-3.5" />
                    {t('app.modeExam')}
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                {mode === 'learning' ? t('app.modeHintLearning') : t('app.modeHintExam')}
              </p>
            </div>
          </div>

          <nav className="mt-4 flex flex-wrap gap-2 border-t border-slate-900/80 pt-3 text-xs">
            {tabs.map((item) => {
              const Icon = item.icon
              const active = tab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={[
                    'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-medium transition',
                    active
                      ? 'border-cyan-400/70 bg-cyan-500/10 text-cyan-50'
                      : 'border-transparent bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white',
                  ].join(' ')}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              )
            })}
            <button
              type="button"
              onClick={() => setTab(defaultTabForMode)}
              className="ml-auto hidden text-[11px] text-slate-500 underline-offset-4 hover:text-slate-300 hover:underline md:inline"
            >
              {t('app.resetDefault')}
            </button>
          </nav>
        </header>

        <main className="flex-1 pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lang}-${mode}-${tab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {content}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
