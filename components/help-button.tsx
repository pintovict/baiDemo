"use client"

import { Button } from "@/components/ui/button"
import { translations } from "@/lib/translations"
import { useSession } from "@/lib/session-context"
import { HelpCircle } from "lucide-react"

export function HelpButton() {
  const { language } = useSession()
  const t = translations[language]

  const handleHelp = () => {
    // In production, this would open video call interface
    alert("Conectando com operador...")
  }

  return (
    <Button
      variant="outline"
      size="lg"
      onClick={handleHelp}
      className="fixed bottom-8 right-8 h-16 px-8 text-lg text-white bg-[#00A1E0] hover:bg-[#0081B8] font-semibold shadow-lg border-none"
    >
      <HelpCircle className="mr-2 h-6 w-6" />
      {t.help}
    </Button>
  )
}
