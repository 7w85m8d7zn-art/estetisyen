'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultLocale, Locale, siteContent, SiteContent } from '@/i18n/content'

interface LocaleContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  content: SiteContent
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return defaultLocale
  }

  const savedLocale = window.localStorage.getItem('esterbo-locale') as Locale | null
  if (savedLocale === 'tr' || savedLocale === 'en') {
    return savedLocale
  }

  const browserLocale = window.navigator.language.toLowerCase()
  return browserLocale.startsWith('en') ? 'en' : defaultLocale
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(resolveInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    window.localStorage.setItem('esterbo-locale', locale)
  }, [locale])

  const value = useMemo(
    () => ({
      locale,
      setLocale: setLocaleState,
      content: siteContent[locale],
    }),
    [locale]
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)

  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider')
  }

  return context
}
