import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { messages } from './messages'

const STORAGE_KEY = 'security-sandbox-lang'

function getByPath(obj, path) {
  return path.split('.').reduce((o, key) => o?.[key], obj)
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'tr' || saved === 'en') return saved
    const nav = navigator.language?.toLowerCase() ?? 'en'
    return nav.startsWith('tr') ? 'tr' : 'en'
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang === 'tr' ? 'tr' : 'en'
  }, [lang])

  const setLang = useCallback((next) => {
    if (next === 'tr' || next === 'en') setLangState(next)
  }, [])

  const bundle = messages[lang]

  const t = useCallback(
    (path) => {
      const v = getByPath(bundle, path)
      if (v === undefined || v === null) return path
      return v
    },
    [bundle],
  )

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      threats: bundle.threats,
      messages: bundle,
    }),
    [lang, setLang, t, bundle],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
