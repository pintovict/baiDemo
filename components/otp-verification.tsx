"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { translations } from "@/lib/translations"
import { useSession } from "@/lib/session-context"
import { Shield } from "lucide-react"

interface OtpVerificationProps {
  phoneNumber: string
  onVerified: () => void
}

export function OtpVerification({ phoneNumber, onVerified }: OtpVerificationProps) {
  const { language } = useSession()
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [isVerifying, setIsVerifying] = useState(false)
  const t = translations[language]

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0]
    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleVerify = async () => {
    setIsVerifying(true)

    // Simulate OTP verification (in production, this would call the backend)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsVerifying(false)
    onVerified()
  }

  const handleResend = async () => {
    setOtp(["", "", "", "", "", ""])
    // Simulate resending OTP
    await new Promise((resolve) => setTimeout(resolve, 500))
  }

  const isComplete = otp.every((digit) => digit !== "")

  return (
    <Card className="w-full max-w-2xl mx-auto border-2 bg-gradient-to-br from-[#0033A0]/20 to-[#E4002B]/10">
      <CardHeader className="space-y-2 text-center pb-4">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Shield className="h-10 w-10 text-[#001a48]" />
        </div>
        <CardTitle className="text-3xl font-bold text-[#002D74]">{t.enterOtp}</CardTitle>
        <p className="text-lg text-muted-foreground text-pretty">{t.otpSent}</p>
        <p className="text-xl font-semibold text-foreground">{phoneNumber}</p>
      </CardHeader>
      <CardContent className="space-y-8 px-12 pb-12">
        <div className="flex justify-center gap-3">
          {otp.map((digit, index) => (
            <Input
              key={index}
              id={`otp-${index}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              className="w-16 h-20 text-center text-3xl font-bold bg-white"
            />
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <Button
            size="lg"
            onClick={handleVerify}
            disabled={!isComplete || isVerifying}
            className="w-full h-16 text-xl font-semibold bg-[#004A8F] text-white hover:bg-[#001A48]"
          >
            {isVerifying ? "A verificar..." : t.verify}
          </Button>

          <Button variant="ghost" size="lg" onClick={handleResend} className="w-full h-14 text-lg hover:bg-[#0081B8]">
            {t.resendCode}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
