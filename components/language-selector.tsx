"use client"

import { Button } from "@/components/ui/button"
import { useSession } from "@/lib/session-context"
import { Languages } from "lucide-react"
import { useEffect } from "react"

export function LanguageSelector() {
  const { language, setLanguage } = useSession()

  // Debug: Verificar se a linguagem está sendo carregada corretamente
  useEffect(() => {
    console.log("LanguageSelector - current language:", language)
    if (typeof window !== "undefined") {
      console.log("LanguageSelector - localStorage:", localStorage.getItem("bai-app-language"))
    }
  }, [language])

  const languages = [
    { code: "pt" as const, label: "PT", name: "Português" },
    { code: "en" as const, label: "EN", name: "English" },
    { code: "fr" as const, label: "FR", name: "Français" },
  ]

  const handleLanguageChange = (langCode: "pt" | "en" | "fr") => {
    console.log("Changing language to:", langCode)
    setLanguage(langCode)
  }

  return (
    <div className="flex items-center gap-2">
      <Languages className="h-5 w-5 text-[#0033A0]" />
      
      {languages.map((lang) => (
        <Button
          key={lang.code}
          variant="ghost"
          size="sm"
          onClick={() => handleLanguageChange(lang.code)}
          className={`
            min-w-[3.5rem] 
            h-10 
            text-base 
            font-semibold 
            transition-all 
            duration-200
            ${language === lang.code
              ? "bg-gradient-to-r from-[#0033A0] to-[#0055D4] text-white shadow-md"
              : "bg-white text-[#0033A0] border border-[#0033A0]/30 hover:bg-[#0033A0]/5 hover:text-[#0033A0]"
            }
          `}
          aria-pressed={language === lang.code}
        >
          {lang.label}
        </Button>
      ))}
    </div>
  )
}