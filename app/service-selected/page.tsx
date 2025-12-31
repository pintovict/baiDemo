"use client"

import { Card, CardContent } from "@/components/ui/card"
import { translations } from "@/lib/translations"
import { useSession } from "@/lib/session-context"
import { FileText, UserCog, PlusCircle } from "lucide-react"
import Link from "next/link"
import { LanguageSelector } from "@/components/language-selector"
import { SessionTimer } from "@/components/session-timer"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { HelpButton } from "@/components/help-button"
import { ServiceMenu } from "@/components/service-menu"

export default function ServicePage() {
  const { language, isAuthenticated, logout } = useSession()
  const t = translations[language]

  const router = useRouter()

  const services = [
    {
      title: t.updateData,
      description: "Atualize os seus dados cadastrais",
      icon: UserCog,
      href: "/update-data",
      color: "bg-[#0053B3]",
    }
  ]

  const handleLogout = () => {
    logout()
    router.push("/")
  }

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

      <main className="flex-1 container mx-auto px-6 py-12 flex items-center justify-center">
        <ServiceMenu />
      </main>

      <footer className="border-t py-6 bg-[#0A2D73]">
        <div className="container mx-auto px-6 text-center text-muted-foreground">
          <p className="text-lg text-white">© 1996-2025, BAI - Banco BAI Cabo Verde, S.A. | Sociedade Aberta. All rights reserved.</p>
        </div>
      </footer>

      <HelpButton />
    </div>
  )
}
