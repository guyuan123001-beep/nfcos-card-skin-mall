import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Address, User } from '../types/index'

type UserState = {
  user?: User
  addresses: Address[]
  login: (nickname: string, email?: string, phone?: string) => void
  logout: () => void
  addAddress: (addr: Address) => void
  setDefaultAddress: (id: string) => void
  addSpend: (amount: number) => void
  updateAddress: (id: string, addr: Partial<Address>) => void
  removeAddress: (id: string) => void
}

export const useUserStore = create<UserState>()(persist((set, get) => ({
  user: undefined,
  addresses: [],
  login: (nickname, email, phone) => set({ user: { id: Date.now().toString(), nickname, email, phone, vipLevel: 0 } }),
  logout: () => set({ user: undefined }),
  addAddress: (addr) => set({ addresses: [...get().addresses, addr] }),
  setDefaultAddress: (id) => set({ addresses: get().addresses.map(a => ({ ...a, default: a.id === id })) })
  ,
  addSpend: (amount) => {
    const u = get().user
    if (!u) return
    const total = (u.totalSpent || 0) + amount
    let vipLevel = u.vipLevel
    if (total >= 800) vipLevel = 2
    else if (total >= 300) vipLevel = 1
    set({ user: { ...u, totalSpent: total, vipLevel } })
  }
  ,
  updateAddress: (id, addr) => set({ addresses: get().addresses.map(a => a.id === id ? { ...a, ...addr } : a) }),
  removeAddress: (id) => set({ addresses: get().addresses.filter(a => a.id !== id) })
}), { name: 'anime-user' }))