export type Product = {
  id: string
  name: string
  price: number
  stock: number
  image: string
  description: string
  category: string
  limited?: boolean
  sold?: number
  addedAt?: number
}

export type CartItem = {
  product: Product
  quantity: number
}

export type User = {
  id: string
  nickname: string
  vipLevel: number
  email?: string
  phone?: string
  totalSpent?: number
}

export type Address = {
  id: string
  receiver: string
  phone: string
  detail: string
  default?: boolean
}

export type OrderStatus = 'pending_payment' | 'paid' | 'shipped' | 'completed' | 'canceled'

export type Order = {
  id: string
  items: CartItem[]
  total: number
  status: OrderStatus
  address?: Address
  createdAt: number
  logistics?: Logistics
}

export type Review = {
  id: string
  productId: string
  user: string
  rating: number
  content: string
  createdAt: number
}

export type TrackingEvent = {
  time: number
  status: string
  desc: string
}

export type Logistics = {
  company: string
  trackingNo: string
  events: TrackingEvent[]
}

export type AfterSalesStatus = 'pending' | 'processing' | 'resolved' | 'rejected'

export type AfterSalesTicket = {
  id: string
  orderId: string
  type: 'refund' | 'exchange'
  reason: string
  status: AfterSalesStatus
  createdAt: number
}
export type Coupon = {
  code: string
  rate: number
  requireVip?: boolean
  expiresAt?: number
}