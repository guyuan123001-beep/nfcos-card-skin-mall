import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type FavState = {
  ids: string[]
  toggle: (id: string) => void
  has: (id: string) => boolean
}

export const useFavStore = create<FavState>()(persist((set, get) => ({
  ids: [],
  toggle: (id) => {
    const s = new Set(get().ids)
    if (s.has(id)) s.delete(id); else s.add(id)
    set({ ids: Array.from(s) })
  },
  has: (id) => get().ids.includes(id)
}), { name: 'anime-favs' }))