import { create } from 'zustand'
import { Order, OrderStatus, Address, Logistics, TrackingEvent } from '../types/index'
import { useCartStore } from './cart'

type OrderState = {
  orders: Order[]
  createOrder: () => Order
  updateStatus: (id: string, status: OrderStatus) => void
  setAddress: (id: string, address: Address) => void
  setLogistics: (id: string, logistics: Logistics) => void
  addTrackingEvent: (id: string, event: TrackingEvent) => void
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [],
  createOrder: () => {
    const cart = useCartStore.getState()
    const items = cart.items
    const total = cart.total()
    const order: Order = {
      id: Date.now().toString(),
      items,
      total,
      status: 'pending_payment',
      createdAt: Date.now()
    }
    set({ orders: [order, ...get().orders] })
    return order
  },
  updateStatus: (id, status) => {
    const orders = get().orders.map(o => {
      if (o.id !== id) return o
      let updated: Order = { ...o, status }
      if (status === 'shipped') {
        if (!updated.logistics) {
          updated.logistics = {
            company: '蜂鸟快递',
            trackingNo: 'SF' + Math.floor(Math.random()*1e8).toString().padStart(8,'0'),
            events: []
          }
        }
        updated.logistics.events = [
          { time: Date.now(), status: '包裹已出库', desc: '仓库打包完成，等待揽件' },
          ...(updated.logistics.events || [])
        ]
      }
      if (status === 'completed' && updated.logistics) {
        updated.logistics.events = [
          { time: Date.now(), status: '已签收', desc: '用户已签收' },
          ...(updated.logistics.events || [])
        ]
      }
      return updated
    })
    set({ orders })
  },
  setAddress: (id, address) => set({ orders: get().orders.map(o => o.id === id ? { ...o, address } : o) }),
  setLogistics: (id, logistics) => set({ orders: get().orders.map(o => o.id === id ? { ...o, logistics } : o) }),
  addTrackingEvent: (id, event) => set({ orders: get().orders.map(o => o.id === id ? { ...o, logistics: { ...(o.logistics || { company: '蜂鸟快递', trackingNo: 'SF' + Math.floor(Math.random()*1e8).toString().padStart(8,'0'), events: [] }), events: [event, ...((o.logistics && o.logistics.events) || [])] } } : o) })
}))