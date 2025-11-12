"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { transactionAPI } from "@/lib/api"

interface Category {
  category_id: string
  name: string
  type: "income" | "expense"
  created_at: string
}

interface TransactionData {
  type: "income" | "expense"
  amount: string
  category_id: string
  note: string
}

export default function TransactionForm({
  transactionId,
}: {
  transactionId?: string
}) {
  const router = useRouter()
  const [formData, setFormData] = useState<TransactionData>({
    type: "expense",
    amount: "",
    category_id: "",
    note: "",
  })
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isFetchingCategories, setIsFetchingCategories] = useState(false)
  const [error, setError] = useState("")

  // Fetch categories whenever type changes
  useEffect(() => {
    fetchCategories(formData.type)
  }, [formData.type])

  // Fetch transaction data if editing
  useEffect(() => {
    if (transactionId) {
      fetchTransaction(transactionId)
    }
  }, [transactionId])

  const fetchCategories = async (type: "income" | "expense") => {
    try {
      setIsFetchingCategories(true)
      const token = localStorage.getItem("token")
      
      if (!token) {
        setError("Please log in to continue")
        return
      }

      const response = await fetch(
        `http://localhost:8000/api/v1/categories?type=${type}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (response.ok) {
        const result = await response.json()
        // API returns { data: [...] } based on your sendSuccess format
        setCategories(result.data || [])
        
        // Reset category selection when type changes
        setFormData(prev => ({ ...prev, category_id: "" }))
      } else {
        setError("Failed to load categories")
      }
    } catch (err) {
      console.error("Error fetching categories:", err)
      setError("Failed to load categories")
    } finally {
      setIsFetchingCategories(false)
    }
  }

  const fetchTransaction = async (id: string) => {
    try {
      const response = await transactionAPI.getOne(id)
      if (response.status === 200) {
        const tx = response.data
        setFormData({
          type: tx.type || "expense",
          amount: tx.amount ? tx.amount.toString() : "", // Convert number to string for form
          category_id: tx.category_id || "",
          note: tx.note || "",
        })
      }
    } catch (err) {
      setError("Failed to load transaction")
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)
  
    try {
      const amountNum = parseFloat(formData.amount)
  
      if (!formData.category_id || !formData.note || !formData.amount || amountNum <= 0 || isNaN(amountNum)) {
        setError("Please fill in all fields with valid values")
        setIsLoading(false)
        return
      }
  
      const payload = {
        type: formData.type,
        amount: amountNum, // Use the parsed number, not the string
        category_id: formData.category_id,
        note: formData.note,
      }
  
      if (transactionId) {
        await transactionAPI.update(transactionId, payload)
      } else {
        await transactionAPI.create(payload)
      }
  
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to save transaction")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="max-w-2xl p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Type
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            disabled={isLoading}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Category
          </label>
          <select
            name="category_id"
            value={formData.category_id}
            onChange={handleChange}
            disabled={isLoading || isFetchingCategories}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
          >
            <option value="">
              {isFetchingCategories ? "Loading categories..." : "Select a category"}
            </option>
            {categories.map((category) => (
              <option key={category.category_id} value={category.category_id}>
                {category.name}
              </option>
            ))}
          </select>
          {categories.length === 0 && !isFetchingCategories && (
            <p className="text-xs text-muted-foreground mt-1">
              No categories found. Create one first!
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Amount
          </label>
          <Input
            type="number"
            name="amount"
            placeholder="0.00"
            value={formData.amount}
            onChange={handleChange}
            step="0.01"
            min="0"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Note
          </label>
          <textarea
            name="note"
            placeholder="Add notes..."
            value={formData.note}
            onChange={handleChange}
            disabled={isLoading}
            rows={4}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" disabled={isLoading} className="flex-1">
            {isLoading
              ? "Saving..."
              : transactionId
                ? "Update Transaction"
                : "Create Transaction"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={isLoading}
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  )
}