import { ArrowUpRight, ArrowDownLeft } from "lucide-react"

interface TransactionItemProps {
  type: "income" | "expense"
  category: string
  description: string
  amount: number
  date: string
}

export function TransactionItem({ type, category, description, amount, date }: TransactionItemProps) {
  const isExpense = type === "expense"

  return (
    <div className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors rounded-lg">
      <div className="flex items-center gap-3 flex-1">
        <div
          className={`p-2 rounded-lg ${
            isExpense ? "bg-red-100 dark:bg-red-900/20" : "bg-green-100 dark:bg-green-900/20"
          }`}
        >
          {isExpense ? (
            <ArrowUpRight className="text-red-600" size={20} />
          ) : (
            <ArrowDownLeft className="text-green-600" size={20} />
          )}
        </div>
        <div className="flex-1">
          <p className="font-medium text-foreground">{category}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-semibold text-sm ${isExpense ? "text-red-600" : "text-green-600"}`}>
          {isExpense ? "-" : "+"}${amount.toFixed(2)}
        </p>
        <p className="text-xs text-muted-foreground">{new Date(date).toLocaleDateString()}</p>
      </div>
    </div>
  )
}
