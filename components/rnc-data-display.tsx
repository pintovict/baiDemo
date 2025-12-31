"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { translations } from "@/lib/translations"
import { useSession } from "@/lib/session-context"
import type { RNCData } from "@/lib/api/rnc"
import { User, FileText, Users } from "lucide-react"

interface RncDataDisplayProps {
  data: RNCData
  showActions?: boolean
  children?: React.ReactNode
}

export function RncDataDisplay({ data, showActions = true, children }: RncDataDisplayProps) {
  const { language } = useSession()
  const t = translations[language]

  const DataRow = ({ label, value }: { label: string; value: string }) => (
    <div className="flex flex-col gap-1 py-3 border-b last:border-0">
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
      <span className="text-lg font-semibold">{value}</span>
    </div>
  )

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Personal Data */}
      <Card className="border-2">
        <CardHeader className="flex flex-row items-center gap-4 pb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl">{t.personalData}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-0">
          <DataRow label={t.fullName} value={data.fullName} />
          <DataRow label={t.nif} value={data.nif} />
          <DataRow label={t.dateOfBirth} value={new Date(data.dateOfBirth).toLocaleDateString(language)} />
          <DataRow label={t.placeOfBirth} value={data.placeOfBirth} />
          <DataRow label={t.nationality} value={data.nationality} />
          <DataRow label={t.gender} value={data.gender} />
          <DataRow label={t.maritalStatus} value={data.maritalStatus} />
          <DataRow label={t.address} value={`${data.address.street}, ${data.address.city}, ${data.address.province}`} />
          <DataRow label={t.phoneNumber} value={data.phoneNumber} />
          {data.email && <DataRow label={t.email} value={data.email} />}
          {data.profession && <DataRow label={t.profession} value={data.profession} />}
        </CardContent>
      </Card>

      {/* Document Information */}
      <Card className="border-2">
        <CardHeader className="flex flex-row items-center gap-4 pb-4">
          <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
            <FileText className="h-6 w-6 text-secondary" />
          </div>
          <CardTitle className="text-2xl">{t.documentInfo}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-0">
          <DataRow label={t.documentType} value={data.documentType} />
          <DataRow label={t.documentNumber} value={data.documentNumber} />
          <DataRow label={t.issueDate} value={new Date(data.documentIssueDate).toLocaleDateString(language)} />
          <DataRow label={t.expiryDate} value={new Date(data.documentExpiryDate).toLocaleDateString(language)} />
        </CardContent>
      </Card>

      {/* Parental Information */}
      <Card className="border-2">
        <CardHeader className="flex flex-row items-center gap-4 pb-4">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <Users className="h-6 w-6 text-accent" />
          </div>
          <CardTitle className="text-2xl">{t.parentalInfo}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-0">
          <DataRow label={t.fatherName} value={data.fatherName} />
          <DataRow label={t.motherName} value={data.motherName} />
        </CardContent>
      </Card>

      {showActions && children}
    </div>
  )
}
