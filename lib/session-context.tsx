"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"
import type { Language } from "./translations"

interface UserData {
  name: string
  nif: string
  dateOfBirth: string
  address: string
  phoneNumber: string
  nationality: string
  documentType: "CNI" | "PASSPORT"
  documentNumber: string
}

interface SessionContextType {
  language: Language
  setLanguage: (lang: Language) => void
  isAuthenticated: boolean
  userData: UserData | null
  sessionTimeRemaining: number
  authenticate: (data: UserData) => void
  logout: () => void
  resetSessionTimer: () => void
}

const SessionContext = createContext<SessionContextType | undefined>(undefined)

const SESSION_DURATION = 180 // 3 minutes in seconds

export function SessionProvider({ children }: { children: React.ReactNode }) {
  // Carregar linguagem do localStorage ou usar "pt" como padrão
  const [language, setLanguageState] = useState<Language>(() => {
    // Executar apenas no cliente
    if (typeof window !== "undefined") {
      const savedLanguage = localStorage.getItem("bai-app-language") as Language
      // Validação simples
      const validLanguages: Language[] = ["pt", "en", "fr"]
      if (savedLanguage && validLanguages.includes(savedLanguage)) {
        return savedLanguage
      }
    }
    return "pt"
  })

  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userData, setUserData] = useState<UserData | null>(null)
  const [sessionTimeRemaining, setSessionTimeRemaining] = useState(SESSION_DURATION)

  // Função para atualizar a linguagem com persistência
  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    // Persistir no localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("bai-app-language", lang)
    }
  }, [])

  const logout = useCallback(() => {
    setIsAuthenticated(false)
    setUserData(null)
    setSessionTimeRemaining(SESSION_DURATION)
  }, [])

  const authenticate = useCallback((data: UserData) => {
    setUserData(data)
    setIsAuthenticated(true)
    setSessionTimeRemaining(SESSION_DURATION)
  }, [])

  const resetSessionTimer = useCallback(() => {
    setSessionTimeRemaining(SESSION_DURATION)
  }, [])

  // Efeito para garantir que a linguagem é carregada do localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLanguage = localStorage.getItem("bai-app-language") as Language
      const validLanguages: Language[] = ["pt", "en", "fr"]
      
      if (savedLanguage && validLanguages.includes(savedLanguage) && savedLanguage !== language) {
        setLanguageState(savedLanguage)
      }
    }
  }, [language])

  useEffect(() => {
    if (!isAuthenticated) return

    const interval = setInterval(() => {
      setSessionTimeRemaining((prev) => {
        if (prev <= 1) {
          logout()
          return SESSION_DURATION
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isAuthenticated, logout])

  return (
    <SessionContext.Provider
      value={{
        language,
        setLanguage,
        isAuthenticated,
        userData,
        sessionTimeRemaining,
        authenticate,
        logout,
        resetSessionTimer,
      }}
    >
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  const context = useContext(SessionContext)
  if (!context) {
    throw new Error("useSession must be used within SessionProvider")
  }
  return context
}