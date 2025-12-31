"use client"

import { useState } from "react"
import { useSession } from "@/lib/session-context"
import { LanguageSelector } from "@/components/language-selector"
import { SessionTimer } from "@/components/session-timer"
import { IdCardScanner } from "@/components/id-card-scanner"
import { OtpVerification } from "@/components/otp-verification"
import { ServiceMenu } from "@/components/service-menu"
import { HelpButton } from "@/components/help-button"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export default function HomePage() {
  const { language, isAuthenticated, authenticate, logout } = useSession()
  const [step, setStep] = useState<"scan" | "otp" | "menu">("scan")
  const [documentData, setDocumentData] = useState<any>(null)
  const t = translations[language]

  const handleScanComplete = (data: any) => {
    setDocumentData(data)
    setStep("otp")
  }

  const handleOtpVerified = () => {
    authenticate({
      name: documentData.name,
      nif: "123456789",
      dateOfBirth: documentData.dateOfBirth,
      address: "Praia, Cabo Verde", // Changed from Luanda, Angola to Praia, Cabo Verde
      phoneNumber: documentData.phoneNumber,
      nationality: "Cabo-verdiana", // Changed from Angolana to Cabo-verdiana
      documentType: documentData.documentType,
      documentNumber: documentData.documentNumber,
    })
    setStep("menu")
  }

  const handleLogout = () => {
    logout()
    setStep("scan")
    setDocumentData(null)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-28 py-2 flex items-center justify-between h-full">
          <div className="flex items-center">
            <img
              src="/logo-bai.png"
              alt=""
              className="h-18 object-contain py-2"
            />
          </div>


          <div className="flex items-center gap-6">
            <SessionTimer />
            <LanguageSelector />
            {isAuthenticated && (
              <Button
                variant="outline"
                size="lg"
                onClick={handleLogout}
                className="h-12 px-6 text-base font-semibold bg-white text-[#002D74] border-[#002D74] hover:bg-[#002D74] hover:text-white cursor-pointer"
              >
                <LogOut className="mr-2 h-5 w-5" />
                {t.logout}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-12 flex items-center justify-center">
        {step === "scan" && (
          <div className="w-full flex flex-col items-center gap-8">
            <div className="text-center space-y-4 mb-8">
              <h2 className="text-5xl font-bold text-balance text-[#001a48]">{t.welcome}</h2>
              <p className="text-2xl text-pretty max-w-2xl mx-auto text-[#001a48]">
                Sistema de autoatendimento bancário
              </p>
            </div>
            <IdCardScanner onScanComplete={handleScanComplete} />
          </div>
        )}

        {step === "otp" && documentData && (
          <OtpVerification phoneNumber={documentData.phoneNumber} onVerified={handleOtpVerified} />
        )}

        {step === "menu" && isAuthenticated && <ServiceMenu />}
      </main>

      {/* Footer */}
      <footer className="border-t py-6 bg-[#0A2D73]">
        <div className="container mx-auto px-6 text-center text-muted-foreground">
          <p className="text-lg text-white">© 1996-2025, BAI - Banco BAI Cabo Verde, S.A. | Sociedade Aberta. All rights reserved.</p>
        </div>
      </footer>

      <HelpButton />
    </div>
  )
}
