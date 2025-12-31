"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { SessionProvider, useSession } from "@/lib/session-context"
import { LanguageSelector } from "@/components/language-selector"
import { SessionTimer } from "@/components/session-timer"
import { HelpButton } from "@/components/help-button"
import { RncConsentDialog } from "@/components/rnc-consent-dialog"
import { RncDataDisplay } from "@/components/rnc-data-display"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { LogOut, Loader2 } from "lucide-react"
import { type RNCData, fetchRNCData } from "@/lib/api/rnc"
import { BaiSpinner } from "@/components/bai-spinner"

function RncReviewPage() {
  const router = useRouter()
  const { language, isAuthenticated, userData, logout } = useSession()
  const [showConsent, setShowConsent] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [rncData, setRncData] = useState<RNCData | null>(null)
  const t = translations[language]

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  const handleConsent = async () => {
    setShowConsent(false)
    setIsLoading(true)

    try {
      const data = await fetchRNCData(userData?.documentNumber || "")
      setRncData(data)
    } catch (error) {
      console.error("Error fetching RNC data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    router.push("/")
  }

  const handleContinue = () => {
    // Store RNC data in session or state management
    router.back()
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">S</span>
            </div>
            <h1 className="text-3xl font-bold">Selfpoint</h1>
          </div>

          <div className="flex items-center gap-6">
            <SessionTimer />
            <LanguageSelector />
            <Button
              variant="outline"
              size="lg"
              onClick={handleLogout}
              className="h-12 px-6 text-base font-semibold bg-transparent"
            >
              <LogOut className="mr-2 h-5 w-5" />
              {t.logout}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-12">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-6">
            <div className="flex justify-center">
              <BaiSpinner />
            </div>
            <p className="text-2xl font-semibold">{t.loadingRncData}</p>
          </div>
        ) : rncData ? (
          <RncDataDisplay data={rncData}>
            <div className="flex gap-4 mt-8">
              <Button
                variant="outline"
                size="lg"
                onClick={() => router.back()}
                className="flex-1 h-16 text-xl font-semibold"
              >
                {t.back}
              </Button>
              <Button size="lg" onClick={handleContinue} className="flex-1 h-16 text-xl font-semibold">
                {t.continue}
              </Button>
            </div>
          </RncDataDisplay>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="border-t bg-card py-6">
        <div className="container mx-auto px-6 text-center text-muted-foreground">
          <p className="text-lg">© 2025 Selfpoint. Todos os direitos reservados.</p>
        </div>
      </footer>

      {showConsent && <RncConsentDialog onConsent={handleConsent} onCancel={handleCancel} />}

      <HelpButton />
    </div>
  )
}

export default function Page() {
  return (
    <SessionProvider>
      <RncReviewPage />
    </SessionProvider>
  )
}
