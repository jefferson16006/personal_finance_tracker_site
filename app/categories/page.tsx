"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { categoryAPI } from "@/lib/api"
import { Plus, Edit2, Trash2, X } from "lucide-react"

interface Category {
  category_id: string
  name: string
  type: "income" | "expense"
  created_at: string
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [newCategoryName, setNewCategoryName] = useState("")
  const [newCategoryType, setNewCategoryType] = useState<"income" | "expense">("expense")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [isCreating, setIsCreating] = useState(false)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      setIsLoading(true)
      const token = localStorage.getItem("token")
      
      if (!token) {
        setError("Please log in to continue")
        return
      }

      const response = await fetch(
        `http://localhost:8000/api/v1/categories`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (response.ok) {
        const result = await response.json()
        setCategories(result.data || [])
      } else {
        setError("Failed to load categories")
      }
    } catch (err) {
      console.error("Error fetching categories:", err)
      setError("Failed to load categories")
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!newCategoryName.trim()) {
      setError("Category name cannot be empty")
      return
    }

    try {
      setIsCreating(true)
      const token = localStorage.getItem("token")
      
      const response = await fetch("http://localhost:8000/api/v1/categories/new/category", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: newCategoryName.trim(),
          type: newCategoryType,
        }),
      })

      if (response.ok) {
        const result = await response.json()
        setCategories([...categories, result.data])
        setNewCategoryName("")
        setNewCategoryType("expense")
      } else {
        setError("Failed to create category")
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create category")
    } finally {
      setIsCreating(false)
    }
  }

  const handleUpdate = async (id: string) => {
    setError("")

    if (!editingName.trim()) {
      setError("Category name cannot be empty")
      return
    }

    try {
      await categoryAPI.update(id, { name: editingName.trim() })
      setCategories(categories.map((cat) => (cat.category_id === id ? { ...cat, name: editingName.trim() } : cat)))
      setEditingId(null)
      setEditingName("")
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update category")
    }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return

    try {
      await categoryAPI.delete(id)
      setCategories(categories.filter((cat) => cat.category_id !== id))
    } catch (err) {
      setError("Failed to delete category")
    }
  }

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Categories</h1>

        {/* Create New Category */}
        <Card className="p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Add New Category</h2>
          <form onSubmit={handleCreate} className="flex gap-3">
            <select
              value={newCategoryType}
              onChange={(e) => setNewCategoryType(e.target.value as "income" | "expense")}
              disabled={isCreating}
              className="px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <Input
              type="text"
              placeholder="Category name..."
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              disabled={isCreating}
              className="flex-1"
            />
            <Button type="submit" disabled={isCreating} className="gap-2 whitespace-nowrap">
              <Plus size={18} />
              Add
            </Button>
          </form>
        </Card>

        {/* Error Message */}
        {error && (
          <div className="p-4 mb-6 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive flex items-start justify-between">
            <span>{error}</span>
            <button onClick={() => setError("")} className="text-destructive hover:text-destructive/80">
              <X size={18} />
            </button>
          </div>
        )}

        {/* Categories List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : categories.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No categories yet. Create one above!</p>
          </Card>
        ) : (
          <div className="grid gap-3">
            {categories.map((category) => (
              <div key={category.category_id}>
                {editingId === category.category_id ? (
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Input 
                        type="text" 
                        value={editingName} 
                        onChange={(e) => setEditingName(e.target.value)} 
                        autoFocus 
                        className="flex-1"
                      />
                      <Button size="sm" onClick={() => handleUpdate(category.category_id)}>
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingId(null)
                          setEditingName("")
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </Card>
                ) : (
                  <Card className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      {/* Type Badge */}
                      <div className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                        category.type === "income" 
                          ? "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400" 
                          : "bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400"
                      }`}>
                        {category.type}
                      </div>

                      {/* Category Name */}
                      <span className="font-medium text-foreground flex-1">{category.name}</span>

                      {/* Created Date */}
                      <span className="text-sm text-muted-foreground whitespace-nowrap">
                        {new Date(category.created_at).toLocaleDateString()}
                      </span>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setEditingId(category.category_id)
                            setEditingName(category.name)
                          }}
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(category.category_id)}
                          className="text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>
                  </Card>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}