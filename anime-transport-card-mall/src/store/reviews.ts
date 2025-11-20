import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Review } from '../types'

type ReviewState = {
  reviews: Record<string, Review[]>
  add: (r: Review) => void
  list: (productId: string) => Review[]
}

export const useReviewStore = create<ReviewState>()(persist((set, get) => ({
  reviews: {},
  add: (r) => {
    const map = { ...get().reviews }
    const arr = map[r.productId] || []
    map[r.productId] = [r, ...arr]
    set({ reviews: map })
  },
  list: (pid) => get().reviews[pid] || []
}), { name: 'anime-reviews' }))