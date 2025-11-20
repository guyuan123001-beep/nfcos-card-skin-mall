import { payWithStripe } from './adapterStripe'
import { payMock } from './adapterMock'
import { CartItem } from '../types'

type Provider = 'stripe' | 'mock'
const provider: Provider = (import.meta.env.VITE_PAYMENT_PROVIDER as Provider) || 'mock'

export async function pay(items: CartItem[], onSuccess: () => void) {
  if (provider === 'stripe') return payWithStripe(items)
  return payMock(items, onSuccess)
}