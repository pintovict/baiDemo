"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/session-context"
import { LanguageSelector } from "@/components/language-selector"
import { SessionTimer } from "@/components/session-timer"
import { HelpButton } from "@/components/help-button"
import { SignaturePad } from "@/components/signature-pad"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { LogOut, CheckCircle, Loader2 } from "lucide-react"
import { BaiGeneratingSpinner, BaiPulseSpinner, BaiSpinner } from "@/components/bai-spinner"

export default function AccountOpeningPage() {
  const router = useRouter()
  const { language, isAuthenticated, userData, logout, resetSessionTimer } = useSession()
  const [step, setStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [accountCreated, setAccountCreated] = useState(false)
  const [newAccountNumber, setNewAccountNumber] = useState("")

  const [formData, setFormData] = useState({
    accountType: "checking",
    currency: "CVE", // Updated from AOA to CVE (Cape Verde Escudo)
    sourceOfIncome: "employment",
    monthlyIncome: "",
    purposeOfAccount: "personal",
    signature: null as string | null,
    termsAccepted: false,
  })

  const t = translations[language]

  useEffect(() => {
    console.log("[v0] Account opening page - isAuthenticated:", isAuthenticated)
    if (!isAuthenticated) {
      console.log("[v0] User not authenticated, redirecting to home")
      router.push("/")
    }
  }, [isAuthenticated, router])

  const handleNext = () => {
    resetSessionTimer()
    setStep(step + 1)
  }

  const handleBack = () => {
    setStep(step - 1)
  }

  const handleSubmit = async () => {
    setIsProcessing(true)

    // Simulate account creation process
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Generate account number
    const accountNum = `CV${Math.random().toString().slice(2, 15)}` // Changed prefix from AO to CV
    setNewAccountNumber(accountNum)
    setIsProcessing(false)
    setAccountCreated(true)
  }

  const handleFinish = () => {
    router.push("/service-selected")
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (!isAuthenticated) {
    return null
  }

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-6">
          {/* <Loader2 className="h-20 w-20 text-[#00A1E0] animate-spin mx-auto" /> */}
          <div className="flex justify-center">
            <BaiSpinner />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-[#001a48]">{t.processing}</h2>
            <p className="text-xl text-[#001a48] text-pretty">{t.pleaseWait}</p>
          </div>
        </div>
      </div>
    )
  }

  if (accountCreated) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="border-b bg-card">
          <div className="container mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center">
              <img
                src="/logo-bai.png"
                alt=""
                className="h-18 object-contain py-2"
              />
            </div>
            <LanguageSelector />
          </div>
        </header>

        <main className="flex-1 container mx-auto px-6 py-12 flex items-center justify-center">
          <Card className="w-full max-w-2xl border-2 bg-gradient-to-br from-[#0033A0]/20 to-[#E4002B]/10">
            <CardContent className="flex flex-col items-center p-12 gap-8 text-center">
              <div className="w-32 h-32 rounded-full bg-[#00A1E0]/10 flex items-center justify-center">
                <CheckCircle className="h-16 w-16 text-green-500" />
              </div>
              <div className="space-y-3">
                <h2 className="text-4xl font-bold text-balance">{t.accountCreated}</h2>
                <p className="text-xl text-muted-foreground">A sua conta foi criada com sucesso</p>
              </div>
              <div className="w-full space-y-4 bg-muted/50 rounded-lg p-8">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{t.accountNumber}</p>
                  <p className="text-3xl font-bold">{newAccountNumber}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{t.accountType}</p>
                  <p className="text-xl font-semibold">
                    {formData.accountType === "checking"
                      ? t.checkingAccount
                      : formData.accountType === "savings"
                        ? t.savingsAccount
                        : t.businessAccount}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{t.currency}</p>
                  <p className="text-xl font-semibold">{formData.currency}</p>
                </div>
              </div>
              <Button size="lg" onClick={handleFinish} className="w-full h-16 text-xl font-semibold">
                {t.finish}
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <img
            src="/logo-bai.png"
            alt=""
            className="object-contain"
          />

          <div className="flex items-center gap-6">
            <SessionTimer />
            <LanguageSelector />
            <Button
              variant="outline"
              size="lg"
              onClick={handleLogout}
              className="h-12 px-6 text-base font-semibold text-[#002D74] border-[#002D74] hover:bg-[#002D74] hover:text-white cursor-pointer"
            >
              <LogOut className="mr-2 h-5 w-5" />
              {t.logout}
            </Button>
          </div>
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-center gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${
                    i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {i}
                </div>
                {i < 3 && <div className={`w-24 h-1 ${i < step ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">{t.accountOpening}</h2>

          {/* Step 1: Account Type & Currency */}
          {step === 1 && (
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">{t.accountDetails}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <Label className="text-lg font-semibold">{t.accountType}</Label>
                  <RadioGroup
                    value={formData.accountType}
                    onValueChange={(value) => setFormData({ ...formData, accountType: value })}
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="checking" id="checking" />
                      <Label htmlFor="checking" className="flex-1 text-lg cursor-pointer">
                        {t.checkingAccount}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="savings" id="savings" />
                      <Label htmlFor="savings" className="flex-1 text-lg cursor-pointer">
                        {t.savingsAccount}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="business" id="business" />
                      <Label htmlFor="business" className="flex-1 text-lg cursor-pointer">
                        {t.businessAccount}
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-4">
                  <Label htmlFor="currency" className="text-lg font-semibold">
                    {t.currency}
                  </Label>
                  <Select
                    value={formData.currency}
                    onValueChange={(value) => setFormData({ ...formData, currency: value })}
                  >
                    <SelectTrigger id="currency" className="h-14 text-lg">
                      <SelectValue placeholder={t.selectCurrency} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CVE" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                        CVE - Escudo Cabo-verdiano
                      </SelectItem>
                      <SelectItem value="USD" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                        USD - Dólar Americano
                      </SelectItem>
                      <SelectItem value="EUR" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                        EUR - Euro
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button size="lg" onClick={handleNext} className="w-full h-16 text-xl font-semibold">
                  {t.continue}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Step 2: KYC/AML */}
          {step === 2 && (
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">{t.kycVerification}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <Label htmlFor="source" className="text-lg font-semibold">
                    {t.sourceOfIncome}
                  </Label>
                  <Select
                    value={formData.sourceOfIncome}
                    onValueChange={(value) => setFormData({ ...formData, sourceOfIncome: value })}
                  >
                    <SelectTrigger id="source" className="h-14 text-lg">
                      <SelectValue placeholder={t.selectSource} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="employment" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                        {t.employment}
                      </SelectItem>
                      <SelectItem value="business" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                        {t.business}
                      </SelectItem>
                      <SelectItem value="investments" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                        {t.investments}
                      </SelectItem>
                      <SelectItem value="pension" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                        {t.pension}
                      </SelectItem>
                      <SelectItem value="other" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                        {t.other}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <Label className="text-lg font-semibold">{t.purposeOfAccount}</Label>
                  <RadioGroup
                    value={formData.purposeOfAccount}
                    onValueChange={(value) => setFormData({ ...formData, purposeOfAccount: value })}
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="personal" id="personal" />
                      <Label htmlFor="personal" className="flex-1 text-lg cursor-pointer">
                        {t.personalUse}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="salary" id="salary" />
                      <Label htmlFor="salary" className="flex-1 text-lg cursor-pointer">
                        {t.salaryAccount}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="savings" id="savings-purpose" />
                      <Label htmlFor="savings-purpose" className="flex-1 text-lg cursor-pointer">
                        {t.savingsOnly}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="business-trans" id="business-trans" />
                      <Label htmlFor="business-trans" className="flex-1 text-lg cursor-pointer">
                        {t.businessTransactions}
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleBack}
                    className="flex-1 h-16 text-xl font-semibold border-2 border-[#0033A0] text-[#0033A0] hover:text-white hover:bg-[#002D74]"
                  >
                    {t.back}
                  </Button>
                  <Button size="lg" onClick={handleNext} className="flex-1 h-16 text-xl font-semibold">
                    {t.continue}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Signature & Terms */}
          {step === 3 && (
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">{t.reviewAndConfirm}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <Label className="text-lg font-semibold">{t.signature}</Label>
                  <SignaturePad onSignatureChange={(sig) => setFormData({ ...formData, signature: sig })} />
                </div>

                <div className="flex items-start space-x-3 border rounded-lg p-6">
                  <Checkbox
                    id="terms"
                    checked={formData.termsAccepted}
                    onCheckedChange={(checked) => setFormData({ ...formData, termsAccepted: checked as boolean })}
                    className="mt-1"
                  />
                  <Label htmlFor="terms" className="text-lg cursor-pointer leading-relaxed">
                    {t.iAgree} <span className="text-primary font-semibold underline">{t.termsAndConditions}</span> e{" "}
                    <span className="text-primary font-semibold underline">{t.privacyPolicy}</span>
                  </Label>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleBack}
                    className="flex-1 h-16 text-xl font-semibold border-2 border-[#0033A0] text-[#0033A0] hover:text-white hover:bg-[#002D74]"
                  >
                    {t.back}
                  </Button>
                  <Button
                    size="lg"
                    onClick={handleSubmit}
                    disabled={!formData.signature || !formData.termsAccepted}
                    className="flex-1 h-16 text-xl font-semibold"
                  >
                    {t.submitApplication}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <HelpButton />
    </div>
  )
}
