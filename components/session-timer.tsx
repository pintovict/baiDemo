"use client"

import { useSession } from "@/lib/session-context"
import { translations } from "@/lib/translations"
import { Clock } from "lucide-react"
import { useEffect } from "react"

export function SessionTimer() {
  const { sessionTimeRemaining, language, isAuthenticated } = useSession()

  // Debug
  useEffect(() => {
    console.log("SessionTimer - isAuthenticated:", isAuthenticated)
    console.log("SessionTimer - sessionTimeRemaining:", sessionTimeRemaining)
  }, [sessionTimeRemaining, isAuthenticated])

  if (!isAuthenticated) {
    console.log("SessionTimer - User not authenticated, returning null")
    return null
  }

  const minutes = Math.floor(sessionTimeRemaining / 60)
  const seconds = sessionTimeRemaining % 60

  // Determine color based on time remaining
  const getColor = () => {
    if (sessionTimeRemaining > 60) return "text-green-500"
    if (sessionTimeRemaining > 30) return "text-yellow-500"
    return "text-red-500"
  }

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-[#0033A0]/10 rounded-lg border border-[#0033A0]/20">
      <Clock className="h-4 w-4 text-[#0033A0]" />
      <div className="flex flex-col">
        <span className="text-xs text-[#001A48]">Sessão expira em</span>
        <span className={`text-sm font-bold ${getColor()}`}>
          {minutes}:{seconds.toString().padStart(2, "0")}
        </span>
      </div>
    </div>
  )
}