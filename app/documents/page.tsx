"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/session-context"
import { LanguageSelector } from "@/components/language-selector"
import { SessionTimer } from "@/components/session-timer"
import { HelpButton } from "@/components/help-button"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { LogOut, CheckCircle, Loader2, FileText, Mail, Save, Printer, Download } from "lucide-react"
import { BaiSpinner } from "@/components/bai-spinner"

function DocumentsPage() {
  const router = useRouter()
  const { language, isAuthenticated, userData, logout, resetSessionTimer } = useSession()
  const [isProcessing, setIsProcessing] = useState(false)
  const [documentGenerated, setDocumentGenerated] = useState(false)
  const [documentRef, setDocumentRef] = useState("")

  const [formData, setFormData] = useState({
    documentType: "statement",
    period: "last30",
    startDate: "",
    endDate: "",
    account: "CV123456789", // Changed from AO to CV prefix
  })

  const t = translations[language]

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  const handleGenerate = async () => {
    resetSessionTimer()
    setIsProcessing(true)

    // Simulate document generation
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Generate document reference number
    const ref = `DOC${new Date().getFullYear()}${Math.random().toString().slice(2, 10)}`
    setDocumentRef(ref)

    setIsProcessing(false)
    setDocumentGenerated(true)
  }

  const handleDownload = () => {
    // In production, this would trigger actual PDF download
    alert("A descarregar documento...")
  }

  const handleEmail = () => {
    // In production, this would send email
    alert("Documento enviado para " + (userData?.email || "o seu email"))
  }

  const handlePrint = () => {
    // In production, this would trigger printer
    alert("A imprimir documento...")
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
          <div className="flex justify-center">
            <BaiSpinner />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-[#002D74]">{t.processing}</h2>
            <p className="text-xl text-muted-foreground">{t.pleaseWait}</p>
          </div>
        </div>
      </div>
    )
  }

  if (documentGenerated) {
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
          <Card className="w-full max-w-3xl border-2 bg-gradient-to-br from-[#0033A0]/20 to-[#E4002B]/10">
            <CardContent className="p-12 space-y-8">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 rounded-full bg-[#00A1E0]/10 flex items-center justify-center">
                  <CheckCircle className="h-12 w-12 text-green-500" />
                </div>
                <h2 className="text-4xl font-bold text-balance">{t.documentGenerated}</h2>
                <p className="text-xl text-muted-foreground">{t.documentReady}</p>
              </div>

              {/* Document Preview */}
              <div className="border-2 rounded-lg p-8 bg-muted/30 space-y-6">
                <div className="flex items-center justify-center">
                  <FileText className="h-24 w-24 text-primary" />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b pb-3">
                    <span className="text-lg text-muted-foreground">{t.documentType}</span>
                    <span className="text-lg font-semibold">
                      {formData.documentType === "statement"
                        ? t.accountStatement
                        : formData.documentType === "balance"
                          ? t.balanceCertificate
                          : formData.documentType === "account"
                            ? t.accountCertificate
                            : t.ibanCertificate}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-3">
                    <span className="text-lg text-muted-foreground">{t.documentNumber}</span>
                    <span className="text-lg font-bold font-mono">{documentRef}</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-3">
                    <span className="text-lg text-muted-foreground">{t.accountNumber}</span>
                    <span className="text-lg font-semibold">{formData.account}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg text-muted-foreground">{t.generatedDate}</span>
                    <span className="text-lg font-semibold">{new Date().toLocaleDateString(language)}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleDownload}
                  className="h-16 text-lg font-semibold bg-transparent hover:bg-[#00A1E0]"
                >
                  <Download className="mr-2 h-6 w-6" />
                  {t.download}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handlePrint}
                  className="h-16 text-lg font-semibold bg-transparent hover:bg-[#00A1E0]"
                >
                  <Printer className="mr-2 h-6 w-6" />
                  {t.print}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleEmail}
                  className="h-16 text-lg font-semibold bg-transparent hover:bg-[#00A1E0]"
                >
                  <Mail className="mr-2 h-6 w-6" />
                  {t.sendByEmail}
                </Button>
                <Button variant="outline" size="lg" className="h-16 text-lg font-semibold bg-transparent hover:bg-[#00A1E0]">
                  <Save className="mr-2 h-6 w-6" />
                  {t.saveToUsb}
                </Button>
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

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-4xl font-bold text-[#001A48]">{t.documentIssuance}</h2>
            <p className="text-xl text-muted-foreground">{t.selectDocumentType}</p>
          </div>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">{t.documentDetails}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Document Type */}
              <div className="space-y-4">
                <Label className="text-lg font-semibold">{t.documentType}</Label>
                <RadioGroup
                  value={formData.documentType}
                  onValueChange={(value) => setFormData({ ...formData, documentType: value })}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                    <RadioGroupItem value="statement" id="statement" />
                    <Label htmlFor="statement" className="flex-1 text-lg cursor-pointer">
                      {t.accountStatement}
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                    <RadioGroupItem value="balance" id="balance" />
                    <Label htmlFor="balance" className="flex-1 text-lg cursor-pointer">
                      {t.balanceCertificate}
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                    <RadioGroupItem value="account" id="account" />
                    <Label htmlFor="account" className="flex-1 text-lg cursor-pointer">
                      {t.accountCertificate}
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                    <RadioGroupItem value="iban" id="iban" />
                    <Label htmlFor="iban" className="flex-1 text-lg cursor-pointer">
                      {t.ibanCertificate}
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Account Selection */}
              <div className="space-y-4">
                <Label htmlFor="account-select" className="text-lg font-semibold">
                  {t.selectAccount}
                </Label>
                <Select
                  value={formData.account}
                  onValueChange={(value) => setFormData({ ...formData, account: value })}
                >
                  <SelectTrigger id="account-select" className="h-14 text-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CV123456789" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                      CV123456789 - Conta à Ordem (CVE)
                    </SelectItem>
                    <SelectItem value="CV987654321" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                      CV987654321 - Conta Poupança (CVE)
                    </SelectItem>
                    <SelectItem value="CV555666777" className="text-lg hover:bg-[#00A1E0] focus:bg-[#00A1E0]">
                      CV555666777 - Conta à Ordem (USD)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Period Selection (only for statements) */}
              {formData.documentType === "statement" && (
                <div className="space-y-4">
                  <Label className="text-lg font-semibold">{t.selectPeriod}</Label>
                  <RadioGroup
                    value={formData.period}
                    onValueChange={(value) => setFormData({ ...formData, period: value })}
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="last30" id="last30" />
                      <Label htmlFor="last30" className="flex-1 text-lg cursor-pointer">
                        {t.last30Days}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="last3" id="last3" />
                      <Label htmlFor="last3" className="flex-1 text-lg cursor-pointer">
                        {t.last3Months}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="last6" id="last6" />
                      <Label htmlFor="last6" className="flex-1 text-lg cursor-pointer">
                        {t.last6Months}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="lastYear" id="lastYear" />
                      <Label htmlFor="lastYear" className="flex-1 text-lg cursor-pointer">
                        {t.lastYear}
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="custom" id="custom" />
                      <Label htmlFor="custom" className="flex-1 text-lg cursor-pointer">
                        {t.customPeriod}
                      </Label>
                    </div>
                  </RadioGroup>

                  {formData.period === "custom" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                      <div className="space-y-2">
                        <Label htmlFor="startDate">{t.startDate}</Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={formData.startDate}
                          onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                          className="h-14 text-lg"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="endDate">{t.endDate}</Label>
                        <Input
                          id="endDate"
                          type="date"
                          value={formData.endDate}
                          onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                          className="h-14 text-lg"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => router.back()}
                  className="flex-1 h-16 text-xl font-semibold border-2 border-[#0033A0] text-[#0033A0] hover:text-white hover:bg-[#002D74]"
                >
                  {t.back}
                </Button>
                <Button size="lg" onClick={handleGenerate} className="flex-1 h-16 text-xl font-semibold">
                  {t.generateDocument}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <HelpButton />
    </div>
  )
}

export default function Page() {
  return <DocumentsPage />
}
