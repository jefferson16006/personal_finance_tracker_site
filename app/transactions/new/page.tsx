"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import TransactionForm from "@/components/transactions/transaction-form"

export default function NewTransactionPage() {
  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">New Transaction</h1>
        <TransactionForm />
      </div>
    </DashboardLayout>
  )
}
