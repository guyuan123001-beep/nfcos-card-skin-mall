import { create } from 'zustand'
import { Coupon } from '../types'

type CouponState = {
  coupons: Coupon[]
  validate: (code: string, ctx: { isVip: boolean }) => number
  validateDetailed: (code: string, ctx: { isVip: boolean }) => { rate: number; reason?: string }
}

export const useCouponStore = create<CouponState>((set, get) => ({
  coupons: [
    { code: 'ANIME10', rate: 0.1, expiresAt: Date.now() + 365*24*60*60*1000 },
    { code: 'VIP15', rate: 0.15, requireVip: true, expiresAt: Date.now() + 365*24*60*60*1000 }
  ],
  validate: (code, ctx) => {
    const c = get().coupons.find(x => x.code.toUpperCase() === code.toUpperCase())
    if (!c) return 0
    if (c.expiresAt && Date.now() > c.expiresAt) return 0
    if (c.requireVip && !ctx.isVip) return 0
    return c.rate
  },
  validateDetailed: (code, ctx) => {
    const c = get().coupons.find(x => x.code.toUpperCase() === code.toUpperCase())
    if (!c) return { rate: 0, reason: '优惠券不存在' }
    if (c.expiresAt && Date.now() > c.expiresAt) return { rate: 0, reason: '优惠券已过期' }
    if (c.requireVip && !ctx.isVip) return { rate: 0, reason: '需VIP用户才能使用' }
    return { rate: c.rate }
  }
}))