import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AfterSalesTicket, AfterSalesStatus } from '../types'

type ASState = {
  tickets: AfterSalesTicket[]
  add: (t: AfterSalesTicket) => void
  listByOrder: (orderId: string) => AfterSalesTicket[]
  updateStatus: (id: string, status: AfterSalesStatus) => void
}

export const useAfterSalesStore = create<ASState>()(persist((set, get) => ({
  tickets: [],
  add: (t) => set({ tickets: [t, ...get().tickets] }),
  listByOrder: (orderId) => get().tickets.filter(t => t.orderId === orderId),
  updateStatus: (id, status) => set({ tickets: get().tickets.map(t => t.id === id ? { ...t, status } : t) })
}), { name: 'anime-aftersales' }))