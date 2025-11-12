"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { transactionAPI } from "@/lib/api"
import { ArrowUpRight, ArrowDownLeft, Edit2, Trash2, Plus } from "lucide-react"

interface Transaction {
  transaction_id: string
  type: "income" | "expense"
  amount: number
  category: string
  description: string
  created_at: string
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchTransactions()
  }, [])

  const fetchTransactions = async () => {
    try {
      setIsLoading(true)
      const token = localStorage.getItem("token")
      
      if (!token) {
        setError("Please log in to view transactions")
        setIsLoading(false)
        return
      }

      // Use fetch directly like in the dashboard
      const response = await fetch("http://localhost:8000/api/v1/user/transactions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const result = await response.json()
        const data = result.data || []
        const transactionList = Array.isArray(data) ? data : []
        setTransactions(transactionList)
        applyFilters(transactionList, searchTerm, filterType)
      } else {
        setError("Failed to fetch transactions")
      }
    } catch (err: any) {
      setError("Failed to fetch transactions")
      console.error("Error fetching transactions:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const applyFilters = (txs: Transaction[], search: string, type: "all" | "income" | "expense") => {
    let filtered = txs
    if (type !== "all") {
      filtered = filtered.filter((tx) => tx.type === type)
    }
    if (search) {
      filtered = filtered.filter(
        (tx) =>
          tx.category.toLowerCase().includes(search.toLowerCase()) ||
          tx.description.toLowerCase().includes(search.toLowerCase()),
      )
    }
    setFilteredTransactions(filtered)
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    applyFilters(transactions, value, filterType)
  }

  const handleFilterType = (type: "all" | "income" | "expense") => {
    setFilterType(type)
    applyFilters(transactions, searchTerm, type)
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) return

    try {
      await transactionAPI.delete(id)
      const updatedTransactions = transactions.filter((tx) => tx.transaction_id !== id)
      setTransactions(updatedTransactions)
      applyFilters(updatedTransactions, searchTerm, filterType)
    } catch (err) {
      setError("Failed to delete transaction")
    }
  }

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
          <Link href="/transactions/new">
            <Button className="gap-2">
              <Plus size={18} />
              New Transaction
            </Button>
          </Link>
        </div>

        <Card className="p-6 mb-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Search</label>
              <Input
                placeholder="Search by category or description..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Type</label>
              <div className="flex gap-2">
                {(["all", "income", "expense"] as const).map((type) => (
                  <Button
                    key={type}
                    variant={filterType === type ? "default" : "outline"}
                    onClick={() => handleFilterType(type)}
                    className="capitalize"
                  >
                    {type}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="p-6 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive">{error}</div>
        ) : filteredTransactions.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            <p>No transactions found</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredTransactions.map((tx) => (
              <TransactionCard key={tx.transaction_id} transaction={tx} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

function TransactionCard({
  transaction,
  onDelete,
}: {
  transaction: Transaction
  onDelete: (id: string) => void
}) {
  const isExpense = transaction.type === "expense"

  return (
    <Card className="p-4 hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div
          className={`p-3 rounded-lg ${
            isExpense ? "bg-red-100 dark:bg-red-900/20" : "bg-green-100 dark:bg-green-900/20"
          }`}
        >
          {isExpense ? (
            <ArrowUpRight className="text-red-600" size={24} />
          ) : (
            <ArrowDownLeft className="text-green-600" size={24} />
          )}
        </div>

        {/* Category & Description */}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground">{transaction.category}</p>
          <p className="text-sm text-muted-foreground truncate">{transaction.description}</p>
        </div>

        {/* Date */}
        <div className="text-sm text-muted-foreground whitespace-nowrap">
          {new Date(transaction.created_at).toLocaleDateString()}
        </div>

        {/* Amount */}
        <div className={`text-lg font-bold whitespace-nowrap ${isExpense ? "text-red-600" : "text-green-600"}`}>
          {isExpense ? "-" : "+"}${Number(transaction.amount).toFixed(2)}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link href={`/transactions/${transaction.transaction_id}/edit`}>
            <Button variant="outline" size="sm">
              <Edit2 size={16} />
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDelete(transaction.transaction_id)}
            className="text-destructive hover:bg-destructive/10"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>
    </Card>
  )
}