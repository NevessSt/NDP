'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import i18n from '@/lib/i18n'

interface LanguageContextType {
  currentLanguage: string
  availableLanguages: { code: string; name: string; flag: string }[]
  changeLanguage: (languageCode: string) => void
  t: (key: string, options?: any) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { t, i18n: i18nInstance } = useTranslation()
  const [currentLanguage, setCurrentLanguage] = useState('en')

  const availableLanguages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'yo', name: 'Yorùbá', flag: '🇳🇬' },
    { code: 'ha', name: 'Hausa', flag: '🇳🇬' },
    { code: 'ig', name: 'Igbo', flag: '🇳🇬' },
  ]

  useEffect(() => {
    // Initialize i18n
    const savedLanguage = localStorage.getItem('preferred-language') || 'en'
    setCurrentLanguage(savedLanguage)
    i18nInstance.changeLanguage(savedLanguage)
  }, [i18nInstance])

  const changeLanguage = (languageCode: string) => {
    setCurrentLanguage(languageCode)
    i18nInstance.changeLanguage(languageCode)
    localStorage.setItem('preferred-language', languageCode)
  }

  const value = {
    currentLanguage,
    availableLanguages,
    changeLanguage,
    t,
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}