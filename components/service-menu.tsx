"use client"

import { Card, CardContent } from "@/components/ui/card"
import { translations } from "@/lib/translations"
import { useSession } from "@/lib/session-context"
import { FileText, UserCog, PlusCircle } from "lucide-react"
import Link from "next/link"

export function ServiceMenu() {
  const { language } = useSession()
  const t = translations[language]

  const services = [
    {
      title: t.openAccount,
      description: "Abra uma nova conta bancária",
      icon: PlusCircle,
      href: "/account-opening",
      color: "bg-primary",
    },
    {
      title: t.updateData,
      description: "Atualize os seus dados cadastrais",
      icon: UserCog,
      href: "/update-data",
      color: "bg-[#0053B3]",
    },
    {
      title: t.issueDocuments,
      description: "Extratos, certificados e declarações",
      icon: FileText,
      href: "/documents",
      color: "bg-accent",
    }
  ]

  return (
    <div className="w-full max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12 text-[#001a48]">{t.selectService}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <Link key={service.href} href={service.href}>
              <Card className="h-full border-2 hover:border-[#0053B3] transition-all hover:shadow-lg cursor-pointer group">
                <CardContent className="flex flex-col items-center justify-center p-10 gap-6 text-center">
                  <div
                    className={`w-24 h-24 rounded-2xl ${service.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="h-12 w-12 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-[#001a48]">{service.title}</h3>
                    <p className="text-lg text-[#001a48] text-pretty">{service.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
