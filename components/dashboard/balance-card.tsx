import { Card } from "@/components/ui/card"
import { Wallet } from "lucide-react"

interface BalanceCardProps {
  balance: number
  isLoading: boolean
}

export function BalanceCard({ balance, isLoading }: BalanceCardProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Total Balance</p>
          {isLoading ? (
            <div className="h-9 w-32 bg-muted rounded animate-pulse" />
          ) : (
            <p className="text-3xl font-bold text-foreground">${balance.toFixed(2)}</p>
          )}
        </div>
        <Wallet className="text-primary" size={32} />
      </div>
      <p className="text-xs text-muted-foreground">Your current balance</p>
    </Card>
  )
}
