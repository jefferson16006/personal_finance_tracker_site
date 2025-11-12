"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Wallet, ArrowUpRight, ArrowDownLeft } from "lucide-react"
import { transactionAPI } from "@/lib/api"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useParams } from "next/navigation"

interface Transaction {
  transaction_id: string
  type: "income" | "expense"
  amount: number
  category: string
  description: string
  created_at: string
}

export default function DashboardPage() {
  const [balance, setBalance] = useState<number>(0)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [totalIncome, setTotalIncome] = useState<number>(0)
  const [totalExpenses, setTotalExpenses] = useState<number>(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const token = localStorage.getItem("token")
        
        if (!token) {
          setError("Please log in to view your dashboard")
          setIsLoading(false)
          return
        }
        
        // Fetch balance and transactions for authenticated user
        const [balanceRes, transactionsRes] = await Promise.all([
          fetch("http://localhost:8000/api/v1/auth/balance", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch("http://localhost:8000/api/v1/user/transactions", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ])

        if (balanceRes.ok) {
          const balanceData = await balanceRes.json()
          setBalance(balanceData.data.balance || 0)
        }

        if (transactionsRes.ok) {
          const data = await transactionsRes.json()
          const transactionList = data.data || data
          
          if (Array.isArray(transactionList)) {
            // Calculate totals
            const income = transactionList
              .filter(tx => tx.type === "income")
              .reduce((sum, tx) => sum + Number(tx.amount), 0)
            
            const expenses = transactionList
              .filter(tx => tx.type === "expense")
              .reduce((sum, tx) => sum + Number(tx.amount), 0)
            
            setTotalIncome(income)
            setTotalExpenses(expenses)
            
            // Set recent transactions (last 5)
            setTransactions(transactionList.slice(0, 5))
          }
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch data")
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, []) // Add params.id to dependency array

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Balance Card */}
          <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Balance</p>
                <p className="text-3xl font-bold text-foreground">${balance}</p>
              </div>
              <Wallet className="text-primary" size={32} />
            </div>
            <p className="text-xs text-muted-foreground">Your current balance</p>
          </Card>

          {/* Quick Stats */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Income</p>
                <p className="text-2xl font-bold text-green-600">${totalIncome.toFixed(2)}</p>
              </div>
              <ArrowDownLeft className="text-green-600" size={32} />
            </div>
            <p className="text-xs text-muted-foreground">This month</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Expenses</p>
                <p className="text-2xl font-bold text-red-600">${totalExpenses.toFixed(2)}</p>
              </div>
              <ArrowUpRight className="text-red-600" size={32} />
            </div>
            <p className="text-xs text-muted-foreground">This month</p>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Recent Transactions</h2>
            <Link href="/transactions/new">
              <Button size="sm">Add Transaction</Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="p-6 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : error ? (
            <div className="p-6 text-center text-destructive">{error}</div>
          ) : transactions.length === 0 ? (
            <div className="p-6 text-center text-muted-foreground">No transactions yet. Start by adding one!</div>
          ) : (
            <div className="divide-y divide-border">
              {transactions.map((tx) => (
                <TransactionRow key={tx.transaction_id} transaction={tx} />
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}

function TransactionRow({ transaction }: { transaction: Transaction }) {
  const isExpense = transaction.type === "expense"
  return (
    <div className="p-6 flex items-center justify-between hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-4 flex-1">
        <div
          className={`p-2 rounded-lg ${
            isExpense ? "bg-red-100 dark:bg-red-900/20" : "bg-green-100 dark:bg-green-900/20"
          }`}
        >
          {isExpense ? (
            <ArrowUpRight className={isExpense ? "text-red-600" : "text-green-600"} />
          ) : (
            <ArrowDownLeft className={isExpense ? "text-red-600" : "text-green-600"} />
          )}
        </div>
        <div className="flex-1">
          <p className="font-medium text-foreground">{transaction.category}</p>
          <p className="text-sm text-muted-foreground">{transaction.description}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-semibold ${isExpense ? "text-red-600" : "text-green-600"}`}>
          {isExpense ? "-" : "+"}${transaction.amount}
        </p>
        <p className="text-xs text-muted-foreground">{new Date(transaction.created_at).toLocaleDateString()}</p>
      </div>
    </div>
  )
}