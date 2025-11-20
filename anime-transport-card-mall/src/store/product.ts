import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product } from '../types'
import { products as initial } from '../mock/products'

type ProductState = {
  products: Product[]
  getById: (id: string) => Product | undefined
  decrementStock: (id: string, quantity: number) => void
}

export const useProductStore = create<ProductState>()(persist((set, get) => ({
  products: initial,
  getById: (id) => get().products.find(p => p.id === id),
  decrementStock: (id, quantity) => set({ products: get().products.map(p => p.id === id ? { ...p, stock: Math.max(0, p.stock - quantity) } : p) })
}), { name: 'anime-products' }))