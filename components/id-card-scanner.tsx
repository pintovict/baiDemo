"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { translations } from "@/lib/translations"
import { useSession } from "@/lib/session-context"
import { CreditCard, Loader2 } from "lucide-react"
import { BaiSpinner } from "./bai-spinner"

interface IdCardScannerProps {
  onScanComplete: (documentData: any) => void
}

export function IdCardScanner({ onScanComplete }: IdCardScannerProps) {
  const { language } = useSession()
  const [isScanning, setIsScanning] = useState(false)
  const t = translations[language]

  const handleScan = async () => {
    setIsScanning(true)

    // Simulate card reading (in production, this would interface with OCR/NFC reader)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock document data
    const mockData = {
      documentType: "CNI",
      documentNumber: "123456789BA",
      name: "João Silva Santos",
      dateOfBirth: "1985-03-15",
      phoneNumber: "+238 991 23 45", // Updated to Cape Verde phone number
    }

    setIsScanning(false)
    onScanComplete(mockData)
  }

  return (
    <Card className="w-full max-w-2xl mx-auto border-2 bg-gradient-to-br from-[#0033A0]/20 to-[#E4002B]/10 text-white">
      <CardContent className="flex flex-col items-center justify-center p-12 gap-8">
        <div className="w-32 h-32 rounded-full flex items-center justify-center">
          {isScanning ? (
            <div className="flex justify-center mr-[-10]">
              <BaiSpinner />
            </div>
          ) : (
            <CreditCard className="h-16 w-16 text-[#001a48]" />
          )}
        </div>

        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold text-[#002D74]">{isScanning ? t.scanningCard : t.insertCard}</h2>
          <p className="text-xl text-muted-foreground text-pretty">{t.insertCardDescription}</p>
        </div>

        {!isScanning && (
          <Button size="lg" onClick={handleScan} className="min-w-[16rem] h-16 text-xl font-semibold bg-[#002D74] text-white hover:bg-[#001A48]"
          >
            Por favor, insira o seu CNI
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
