import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type RecentState = {
  ids: string[]
  add: (id: string) => void
  list: () => string[]
  clear: () => void
}

export const useRecentStore = create<RecentState>()(persist((set, get) => ({
  ids: [],
  add: (id) => {
    const arr = [id, ...get().ids.filter(x => x !== id)].slice(0, 8)
    set({ ids: arr })
  },
  list: () => get().ids
  ,
  clear: () => set({ ids: [] })
}), { name: 'anime-recent' }))