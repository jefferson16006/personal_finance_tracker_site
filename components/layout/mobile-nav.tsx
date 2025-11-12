"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { useTheme } from "@/context/theme-context"
import { Button } from "@/components/ui/button"
import { Home, Wallet, Tag, Settings, LogOut, Moon, Sun, Menu, X } from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/transactions", label: "Transactions", icon: Wallet },
  { href: "/categories", label: "Categories", icon: Tag },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="md:hidden">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-card border-b border-border">
        <h1 className="text-xl font-bold text-foreground">FinTrack</h1>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-muted rounded-lg">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Menu */}
      {isOpen && (
        <nav className="bg-card border-b border-border p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                <button
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              </Link>
            )
          })}
          <hr className="my-2 border-border" />
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toggleTheme()
              setIsOpen(false)
            }}
            className="w-full justify-start gap-2"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            {theme === "dark" ? "Light" : "Dark"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              logout()
              setIsOpen(false)
            }}
            className="w-full justify-start gap-2 text-destructive"
          >
            <LogOut size={18} />
            Logout
          </Button>
        </nav>
      )}
    </div>
  )
}
