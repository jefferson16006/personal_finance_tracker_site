"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/auth-context"
import { useTheme } from "@/context/theme-context"
import { LogOut, Moon, Sun } from "lucide-react"

export default function SettingsPage() {
  const { logout, user } = useAuth()
  const { theme, toggleTheme } = useTheme()

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Settings</h1>

        <div className="grid gap-6 max-w-2xl">
          {/* Account Section */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">Account</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground">Email Address</label>
                <p className="text-lg font-medium text-foreground mt-1">{user?.email}</p>
              </div>
            </div>
          </Card>

          {/* Appearance Section */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">Appearance</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">Theme</label>
                  <p className="text-sm text-muted-foreground mt-1">
                    Current theme: <span className="capitalize">{theme}</span>
                  </p>
                </div>
                <Button variant="outline" onClick={toggleTheme} className="gap-2 bg-transparent">
                  {theme === "dark" ? (
                    <>
                      <Sun size={18} />
                      Light
                    </>
                  ) : (
                    <>
                      <Moon size={18} />
                      Dark
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>

          {/* Security Section */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">Security</h2>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Manage your account security and login sessions</p>
              <Button variant="destructive" onClick={logout} className="w-full gap-2">
                <LogOut size={18} />
                Logout
              </Button>
            </div>
          </Card>

          {/* About Section */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">About</h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <strong>FinTrack</strong> - Personal Finance Tracker
              </p>
              <p>Version 1.0.0</p>
              <p>Track your income and expenses with ease</p>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
