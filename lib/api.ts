import { axiosInstance } from "./axios"

// Auth API
export const authAPI = {
  login: (email: string, password: string) => axiosInstance.post("/api/v1/auth/login", { email, password }),
  register: (email: string, password: string) => axiosInstance.post("/api/v1/auth/register", { name, email, password }),
  getBalance: () => axiosInstance.get("/api/v1/auth/balance"),
}

// Transaction API
export const transactionAPI = {
  create: (data: any) => axiosInstance.post("/api/v1/user/transaction", data),
  getAll: () => axiosInstance.get("/api/v1/user/transactions"),
  getOne: (id: string) => axiosInstance.get(`/api/v1/user/transaction/${id}`),
  update: (id: string, data: any) => axiosInstance.patch(`/api/v1/user/transaction/${id}`, data),
  delete: (id: string) => axiosInstance.delete(`/api/v1/user/transaction/${id}`),
}

// Category API
export const categoryAPI = {
  create: (data: any) => axiosInstance.post("/api/v1/categories/new/category", data),
  getAll: () => axiosInstance.get("/api/v1/categories"),
  update: (id: string, data: any) => axiosInstance.patch(`/api/v1/categories/category/${id}`, data),
  delete: (id: string) => axiosInstance.delete(`/api/v1/categories/category/${id}`),
}
