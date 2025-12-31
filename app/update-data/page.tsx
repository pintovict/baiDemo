"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/session-context"
import { LanguageSelector } from "@/components/language-selector"
import { SessionTimer } from "@/components/session-timer"
import { HelpButton } from "@/components/help-button"
import { OtpVerification } from "@/components/otp-verification"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { LogOut, CheckCircle, Loader2, FileText } from "lucide-react"
import { BaiGeneratingSpinner, BaiPulseSpinner, BaiSpinner } from "@/components/bai-spinner"

interface UpdateField {
  field: string
  label: string
  oldValue: string
  newValue: string
}

function UpdateDataPage() {
  const router = useRouter()
  const { language, isAuthenticated, userData, logout, resetSessionTimer } = useSession()
  const [isProcessing, setIsProcessing] = useState(false)
  const [updateComplete, setUpdateComplete] = useState(false)
  const [showOtpVerification, setShowOtpVerification] = useState(false)
  const [updatedFields, setUpdatedFields] = useState<UpdateField[]>([])

  const [selectedFields, setSelectedFields] = useState({
    phone: false,
    email: false,
    address: false,
    profession: false,
    maritalStatus: false,
  })

  const [formData, setFormData] = useState({
    phoneNumber: userData?.phoneNumber || "",
    email: "joao.silva@example.com",
    street: "Rua da Missão, Nº 123",
    city: "Praia",
    province: "Praia",
    postalCode: "1000",
    profession: "Engenheiro",
    maritalStatus: "Solteiro",
  })

  const t = translations[language]

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  const handleFieldToggle = (field: keyof typeof selectedFields) => {
    setSelectedFields({ ...selectedFields, [field]: !selectedFields[field] })
  }

  const handleSubmit = () => {
    resetSessionTimer()

    // Check if phone number is being updated
    if (selectedFields.phone && formData.phoneNumber !== userData?.phoneNumber) {
      setShowOtpVerification(true)
    } else {
      processUpdate()
    }
  }

  const handleOtpVerified = () => {
    setShowOtpVerification(false)
    processUpdate()
  }

  const processUpdate = async () => {
    setIsProcessing(true)

    // Build list of updated fields
    const updates: UpdateField[] = []

    if (selectedFields.phone) {
      updates.push({
        field: "phoneNumber",
        label: t.phoneNumber,
        oldValue: userData?.phoneNumber || "",
        newValue: formData.phoneNumber,
      })
    }
    if (selectedFields.email) {
      updates.push({
        field: "email",
        label: t.email,
        oldValue: "joao.silva@example.com",
        newValue: formData.email,
      })
    }
    if (selectedFields.address) {
      updates.push({
        field: "address",
        label: t.address,
        oldValue: "Rua da Missão, Nº 123, Luanda",
        newValue: `${formData.street}, ${formData.city}`,
      })
    }
    if (selectedFields.profession) {
      updates.push({
        field: "profession",
        label: t.profession,
        oldValue: "Engenheiro",
        newValue: formData.profession,
      })
    }
    if (selectedFields.maritalStatus) {
      updates.push({
        field: "maritalStatus",
        label: t.maritalStatus,
        oldValue: "Solteiro",
        newValue: formData.maritalStatus,
      })
    }

    setUpdatedFields(updates)

    // Simulate update process
    await new Promise((resolve) => setTimeout(resolve, 2500))

    setIsProcessing(false)
    setUpdateComplete(true)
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

  if (showOtpVerification) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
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
            </div>
          </div>
        </header>

        <main className="flex-1 container mx-auto px-6 py-12 flex items-center justify-center">
          <OtpVerification phoneNumber={formData.phoneNumber} onVerified={handleOtpVerified} />
        </main>
      </div>
    )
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
            <h2 className="text-3xl font-bold text-[#001A48]">{t.processing}</h2>
            <p className="text-xl text-muted-foreground">{t.pleaseWait}</p>
          </div>
        </div>
      </div>
    )
  }

  if (updateComplete) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="border-b bg-white">
          <div className="container mx-auto px-28 py-2 flex items-center justify-between h-full">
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
                <h2 className="text-4xl font-bold text-[#001A48]">{t.dataUpdated}</h2>
                <p className="text-xl text-muted-foreground">{t.dataUpdateSuccess}</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-[#001A48]">{t.updateSummary}</h3>
                <div className="space-y-3">
                  {updatedFields.map((field, index) => (
                    <Card key={index} className="border bg-gradient-to-br from-[#0033A0]/20 to-[#E4002B]/10">
                      <CardContent className="p-6">
                        <div className="space-y-3">
                          <p className="text-lg font-semibold text-primary">{field.label}</p>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <p className="text-sm text-muted-foreground">{t.oldValue}</p>
                              <p className="text-base font-medium line-through">{field.oldValue}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm text-muted-foreground">{t.newValue}</p>
                              <p className="text-base font-bold">{field.newValue}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" size="lg" className="flex-1 h-16 text-xl font-semibold bg-white text-[#002D74] border-[#002D74] hover:bg-[#002D74] hover:text-white cursor-pointer">
                  <FileText className="mr-2 h-6 w-6 text-[#001A48]" />
                  {t.download}
                </Button>
                <Button size="lg" onClick={handleFinish} className="flex-1 h-16 text-xl font-semibold bg-[#004A8F] text-white hover:bg-[#001A48] cursor-pointer">
                  {t.finish}
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  const hasSelection = Object.values(selectedFields).some((v) => v)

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
            <Button
              variant="outline"
              size="lg"
              onClick={handleLogout}
              className="h-12 px-6 text-base font-semibold bg-white text-[#002D74] border-[#002D74] hover:bg-[#002D74] hover:text-white cursor-pointer"
            >
              <LogOut className="mr-2 h-5 w-5" />
              {t.logout}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-4xl font-bold">{t.updatePersonalData}</h2>
            <p className="text-xl text-muted-foreground">{t.selectDataToUpdate}</p>
          </div>

          {/* Phone Number */}
          <Card className="border-2">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Checkbox
                  id="phone"
                  checked={selectedFields.phone}
                  onCheckedChange={() => handleFieldToggle("phone")}
                  className="mt-1"
                />
                <div className="flex-1 space-y-4">
                  <Label htmlFor="phone" className="text-xl font-bold cursor-pointer">
                    {t.updatePhone}
                  </Label>
                  {selectedFields.phone && (
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">{t.currentValue}</Label>
                        <p className="text-lg font-medium">{userData?.phoneNumber}</p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="newPhone">{t.newPhoneNumber}</Label>
                        <Input
                          id="newPhone"
                          type="tel"
                          value={formData.phoneNumber}
                          onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                          className="h-14 text-lg"
                          placeholder="+238 9XX XX XX"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Email */}
          <Card className="border-2">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Checkbox
                  id="email"
                  checked={selectedFields.email}
                  onCheckedChange={() => handleFieldToggle("email")}
                  className="mt-1"
                />
                <div className="flex-1 space-y-4">
                  <Label htmlFor="email" className="text-xl font-bold cursor-pointer">
                    {t.updateEmail}
                  </Label>
                  {selectedFields.email && (
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">{t.currentValue}</Label>
                        <p className="text-lg font-medium">joao.silva@example.com</p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="newEmail">{t.newEmail}</Label>
                        <Input
                          id="newEmail"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="h-14 text-lg"
                          placeholder="novo@example.com"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address */}
          <Card className="border-2">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Checkbox
                  id="address"
                  checked={selectedFields.address}
                  onCheckedChange={() => handleFieldToggle("address")}
                  className="mt-1"
                />
                <div className="flex-1 space-y-4">
                  <Label htmlFor="address" className="text-xl font-bold cursor-pointer">
                    {t.updateAddress}
                  </Label>
                  {selectedFields.address && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">{t.currentValue}</Label>
                        <p className="text-lg font-medium">Avenida Amílcar Cabral, nº 97, Plateau, Praia</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="street">{t.street}</Label>
                          <Input
                            id="street"
                            value={formData.street}
                            onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                            className="h-14 text-lg"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="city">{t.city}</Label>
                          <Input
                            id="city"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            className="h-14 text-lg"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="province">{t.province}</Label>
                          <Input
                            id="province"
                            value={formData.province}
                            onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                            className="h-14 text-lg"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Profession */}
          <Card className="border-2">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Checkbox
                  id="profession"
                  checked={selectedFields.profession}
                  onCheckedChange={() => handleFieldToggle("profession")}
                  className="mt-1"
                />
                <div className="flex-1 space-y-4">
                  <Label htmlFor="profession" className="text-xl font-bold cursor-pointer">
                    {t.updateProfession}
                  </Label>
                  {selectedFields.profession && (
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">{t.currentValue}</Label>
                        <p className="text-lg font-medium">Engenheiro</p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="newProfession">{t.profession}</Label>
                        <Input
                          id="newProfession"
                          value={formData.profession}
                          onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                          className="h-14 text-lg"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Marital Status */}
          <Card className="border-2">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Checkbox
                  id="maritalStatus"
                  checked={selectedFields.maritalStatus}
                  onCheckedChange={() => handleFieldToggle("maritalStatus")}
                  className="mt-1"
                />
                <div className="flex-1 space-y-4">
                  <Label htmlFor="maritalStatus" className="text-xl font-bold cursor-pointer">
                    {t.updateMaritalStatus}
                  </Label>
                  {selectedFields.maritalStatus && (
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">{t.currentValue}</Label>
                        <p className="text-lg font-medium">Solteiro</p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="newMaritalStatus">{t.maritalStatus}</Label>
                        <Select
                          value={formData.maritalStatus}
                          onValueChange={(value) => setFormData({ ...formData, maritalStatus: value })}
                        >
                          <SelectTrigger id="newMaritalStatus" className="h-14 text-lg">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Solteiro" className="text-lg">
                              {t.single}
                            </SelectItem>
                            <SelectItem value="Casado" className="text-lg">
                              {t.married}
                            </SelectItem>
                            <SelectItem value="Divorciado" className="text-lg">
                              {t.divorced}
                            </SelectItem>
                            <SelectItem value="Viúvo" className="text-lg">
                              {t.widowed}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              variant="outline"
              size="lg"
              onClick={() => router.back()}
              className="flex-1 h-16 text-xl font-semibold border bg-white text-[#002D74] border-[#002D74] hover:bg-[#002D74] hover:text-white cursor-pointer"
            >
              {t.back}
            </Button>
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={!hasSelection}
              className="flex-1 h-16 text-xl font-semibold bg-[#004A8F] text-white hover:bg-[#001A48] cursor-pointer"
            >
              {t.confirmChanges}
            </Button>
          </div>
        </div>
      </main>

      <HelpButton />
    </div>
  )
}

export default function Page() {
  return <UpdateDataPage />
}
