'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

type Lang = 'es' | 'en'

interface AppCtx {
  lang: Lang
  toggleLang: () => void
}

const AppContext = createContext<AppCtx>({
  lang: 'es',
  toggleLang: () => {},
})

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('es')

  return (
    <AppContext.Provider value={{
      lang,
      toggleLang: () => setLang(l => l === 'es' ? 'en' : 'es'),
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
