'use client'

import { useState } from 'react'
import { Globe } from 'lucide-react'

export default function LanguageSwitcher() {
  const [language, setLanguage] = useState<'en' | 'hi'>('en')
  
  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en')
    // In a real app, this would update global state/context
  }
  
  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
    >
      <Globe className="w-4 h-4" />
      <span className="font-medium">{language === 'en' ? 'English' : 'हिंदी'}</span>
    </button>
  )
}