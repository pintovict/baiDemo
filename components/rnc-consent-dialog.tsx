"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { translations } from "@/lib/translations"
import { useSession } from "@/lib/session-context"
import { Shield, CheckCircle } from "lucide-react"

interface RncConsentDialogProps {
  onConsent: () => void
  onCancel: () => void
}

export function RncConsentDialog({ onConsent, onCancel }: RncConsentDialogProps) {
  const { language } = useSession()
  const t = translations[language]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
      <Card className="w-full max-w-2xl border-2">
        <CardHeader className="space-y-4 text-center pb-6">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Shield className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold">{t.rncDataConsent}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8 px-8 pb-8">
          <p className="text-xl text-center text-muted-foreground leading-relaxed text-pretty">{t.rncConsentMessage}</p>

          <div className="bg-muted/50 rounded-lg p-6 space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <p className="text-lg">Os seus dados serão utilizados apenas para o serviço solicitado</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <p className="text-lg">Todas as informações são protegidas e confidenciais</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <p className="text-lg">Conformidade com a Lei de Proteção de Dados</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={onCancel}
              className="flex-1 h-16 text-xl font-semibold bg-transparent"
            >
              {t.cancel}
            </Button>
            <Button size="lg" onClick={onConsent} className="flex-1 h-16 text-xl font-semibold">
              {t.iConsent}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
