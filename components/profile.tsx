"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, LogOut } from "lucide-react"

export default function Profile({ user }: { user?: any }) {
  const [profileData, setProfileData] = useState<any>(null)

  useEffect(() => {
    if (user?.id) {
      fetchProfileData()
    }
  }, [user?.id])

  const fetchProfileData = async () => {
    try {
      const response = await fetch(`/api/profile?userId=${user.id}`)
      const data = await response.json()
      setProfileData(data)
    } catch (error) {
      console.error("Error fetching profile:", error)
    }
  }

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      const tg = (window as any).Telegram?.WebApp
      if (tg) {
        tg.close()
      }
    }
  }

  return (
    <div className="space-y-4">
      {/* User Info Card */}
      <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <User className="w-4 h-4" />
            Profile Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Name</p>
            <p className="text-sm font-medium">
              {user?.first_name} {user?.last_name || ""}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">User ID</p>
            <p className="text-sm font-medium font-mono">{user?.id}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Username</p>
            <p className="text-sm font-medium">@{user?.username || "Not set"}</p>
          </div>
          {profileData && (
            <>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Member Since</p>
                <p className="text-sm font-medium">{new Date(profileData.joinedAt).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Status</p>
                <Badge variant="outline">{profileData.status || "Active"}</Badge>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Statistics */}
      {profileData && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Your Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <p className="text-sm text-muted-foreground">Tickets Submitted</p>
              <p className="text-sm font-semibold">{profileData.ticketsCount || 0}</p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm text-muted-foreground">Surveys Completed</p>
              <p className="text-sm font-semibold">{profileData.surveysCount || 0}</p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm text-muted-foreground">Points Earned</p>
              <p className="text-sm font-semibold text-accent">{profileData.points || 0}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <Button
        variant="outline"
        className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 bg-transparent"
        onClick={handleLogout}
      >
        <LogOut className="w-4 h-4 mr-2" />
        Close App
      </Button>
    </div>
  )
}
