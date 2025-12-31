"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Monitor,
  Activity,
  Users,
  FileText,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  Clock,
  Printer,
  Wifi,
  HardDrive,
  RefreshCw,
} from "lucide-react"

export default function AdminPage() {
  const [lastUpdate, setLastUpdate] = useState(new Date())

  const handleRefresh = () => {
    setLastUpdate(new Date())
  }

  // Mock data
  const stats = {
    totalSessions: 248,
    activeSessions: 3,
    completedToday: 245,
    accountsOpened: 42,
    dataUpdates: 89,
    documentsIssued: 114,
    avgSessionTime: "4m 32s",
    successRate: 98.4,
  }

  const recentActivities = [
    { id: 1, type: "account", user: "João Silva", time: "2 minutos atrás", status: "completed" },
    { id: 2, type: "document", user: "Maria Santos", time: "5 minutos atrás", status: "completed" },
    { id: 3, type: "update", user: "Pedro Costa", time: "8 minutos atrás", status: "in-progress" },
    { id: 4, type: "document", user: "Ana Ferreira", time: "12 minutos atrás", status: "completed" },
    { id: 5, type: "account", user: "Carlos Mendes", time: "15 minutos atrás", status: "completed" },
  ]

  const hardwareStatus = {
    cardReader: { status: "online", lastCheck: "1 min atrás" },
    printer: { status: "online", lastCheck: "1 min atrás", paper: 85 },
    network: { status: "online", latency: "12ms" },
    storage: { status: "ok", used: 42, total: 100 },
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
      case "ok":
      case "completed":
        return "bg-green-500"
      case "in-progress":
        return "bg-blue-500"
      case "warning":
        return "bg-yellow-500"
      case "error":
      case "offline":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "document":
        return "Emissão de Declaração"
      case "update":
        return "Atualização de Dados"
      default:
        return type
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">S</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">Dashboard Administrativo</h1>
              <p className="text-sm text-muted-foreground">Última atualização: {lastUpdate.toLocaleTimeString("pt")}</p>
            </div>
          </div>

          <Button onClick={handleRefresh} size="lg" variant="outline" className="h-12 px-6 bg-transparent">
            <RefreshCw className="mr-2 h-5 w-5" />
            Atualizar
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Sessões Hoje</CardTitle>
              <Users className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.totalSessions}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-500 font-semibold">{stats.activeSessions} ativas</span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Contas Abertas</CardTitle>
              <TrendingUp className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.accountsOpened}</div>
              <p className="text-xs text-muted-foreground mt-1">
                +{Math.round((stats.accountsOpened / stats.totalSessions) * 100)}% do total
              </p>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Documentos Emitidos</CardTitle>
              <FileText className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.documentsIssued}</div>
              <p className="text-xs text-muted-foreground mt-1">
                +{Math.round((stats.documentsIssued / stats.totalSessions) * 100)}% do total
              </p>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Taxa de Sucesso</CardTitle>
              <Activity className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.successRate}%</div>
              <p className="text-xs text-muted-foreground mt-1">Tempo médio: {stats.avgSessionTime}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <Card className="border-2 lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Atividade Recente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(activity.status)}`} />
                      <div>
                        <p className="font-semibold">{activity.user}</p>
                        <p className="text-sm text-muted-foreground">{getTypeLabel(activity.type)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={activity.status === "completed" ? "default" : "secondary"}>
                        {activity.status === "completed" ? "Concluído" : "Em Progresso"}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Hardware Status */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                Estado do Hardware
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Card Reader */}
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(hardwareStatus.cardReader.status)}`} />
                  <div>
                    <p className="font-semibold text-sm">Leitor de Cartões</p>
                    <p className="text-xs text-muted-foreground">{hardwareStatus.cardReader.lastCheck}</p>
                  </div>
                </div>
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>

              {/* Printer */}
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(hardwareStatus.printer.status)}`} />
                  <div>
                    <p className="font-semibold text-sm">Impressora</p>
                    <p className="text-xs text-muted-foreground">Papel: {hardwareStatus.printer.paper}%</p>
                  </div>
                </div>
                <Printer className="h-5 w-5 text-green-500" />
              </div>

              {/* Network */}
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(hardwareStatus.network.status)}`} />
                  <div>
                    <p className="font-semibold text-sm">Rede</p>
                    <p className="text-xs text-muted-foreground">Latência: {hardwareStatus.network.latency}</p>
                  </div>
                </div>
                <Wifi className="h-5 w-5 text-green-500" />
              </div>

              {/* Storage */}
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(hardwareStatus.storage.status)}`} />
                  <div>
                    <p className="font-semibold text-sm">Armazenamento</p>
                    <p className="text-xs text-muted-foreground">
                      {hardwareStatus.storage.used}GB / {hardwareStatus.storage.total}GB
                    </p>
                  </div>
                </div>
                <HardDrive className="h-5 w-5 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Operations by Type */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Operações por Tipo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${(stats.accountsOpened / stats.totalSessions) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {Math.round((stats.accountsOpened / stats.totalSessions) * 100)}% do total
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Atualização de Dados</span>
                  <span className="text-2xl font-bold">{stats.dataUpdates}</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-secondary"
                    style={{ width: `${(stats.dataUpdates / stats.totalSessions) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {Math.round((stats.dataUpdates / stats.totalSessions) * 100)}% do total
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Emissão de Declarações</span>
                  <span className="text-2xl font-bold">{stats.documentsIssued}</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${(stats.documentsIssued / stats.totalSessions) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {Math.round((stats.documentsIssued / stats.totalSessions) * 100)}% do total
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card className="border-2 border-yellow-500/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-600">
              <AlertCircle className="h-5 w-5" />
              Alertas do Sistema
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                <p className="text-sm">
                  <span className="font-semibold">Manutenção Programada:</span> O sistema estará offline no dia 15/02
                  das 02:00 às 04:00 para atualizações.
                </p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                <p className="text-sm">
                  <span className="font-semibold">Impressora:</span> Nível de papel a 85%. Considere reabastecer em
                  breve.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
