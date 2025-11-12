"use client"

import { useParams } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import TransactionForm from "@/components/transactions/transaction-form"

export default function EditTransactionPage() {
  const params = useParams()
  const id = params?.id as string
  console.log(id)  

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Edit Transaction</h1>
        <TransactionForm transactionId={id} />
      </div>
    </DashboardLayout>
  )
}
