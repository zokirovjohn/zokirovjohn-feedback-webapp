"use client"

import { useEffect, useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Ticket, PieChart, HelpCircle, BarChart3, Settings, Users } from "lucide-react"
import Dashboard from "@/components/dashboard"
import TicketsPage from "@/components/tickets"
import SurveysPage from "@/components/surveys"
import FAQPage from "@/components/faq"
import Profile from "@/components/profile"
import Extracurricular from "@/components/extracurricular" // ✅ qo‘shildi

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("dashboard")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const tg = (window as any).Telegram?.WebApp
      if (tg) {
        tg.ready()
        tg.expand()

        // Telegram foydalanuvchi ma’lumotlarini olish
        const userData = tg.initDataUnsafe?.user
        if (userData) {
          setUser(userData)
        }
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">Cyber University</h1>
            <p className="text-sm text-muted-foreground">Student Hub</p>
          </div>
          {user && (
            <div className="text-right">
              <p className="text-sm font-medium">{user.first_name}</p>
              <p className="text-xs text-muted-foreground">ID: {user.id}</p>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* 🔹 Tabs navigation */}
          <TabsList className="grid w-full grid-cols-6 mb-6 bg-muted/50">
            <TabsTrigger value="dashboard" className="text-xs sm:text-sm">
              <BarChart3 className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="tickets" className="text-xs sm:text-sm">
              <Ticket className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Tickets</span>
            </TabsTrigger>
            <TabsTrigger value="surveys" className="text-xs sm:text-sm">
              <PieChart className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Surveys</span>
            </TabsTrigger>
            <TabsTrigger value="faq" className="text-xs sm:text-sm">
              <HelpCircle className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">FAQ</span>
            </TabsTrigger>
            <TabsTrigger value="clubs" className="text-xs sm:text-sm"> {/* ✅ Yangi tab */}
              <Users className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Clubs</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="text-xs sm:text-sm">
              <Settings className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Profile</span>
            </TabsTrigger>
          </TabsList>

          {/* 🔹 Tabs contents */}
          <TabsContent value="dashboard" className="space-y-4">
            <Dashboard userId={user?.id} />
          </TabsContent>

          <TabsContent value="tickets" className="space-y-4">
            <TicketsPage userId={user?.id} />
          </TabsContent>

          <TabsContent value="surveys" className="space-y-4">
            <SurveysPage userId={user?.id} />
          </TabsContent>

          <TabsContent value="faq" className="space-y-4">
            <FAQPage />
          </TabsContent>

          <TabsContent value="clubs" className="space-y-4"> {/* ✅ Yangi Clubs bo‘limi */}
            <Extracurricular />
          </TabsContent>

          <TabsContent value="profile" className="space-y-4">
            <Profile user={user} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
