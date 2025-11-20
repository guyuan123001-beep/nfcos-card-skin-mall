import { CartItem } from '../types'
import { post } from '../api'

export async function payWithStripe(items: CartItem[]) {
  const data = await post<{ url?: string }>(`/create-checkout-session`, { items })
  if (data.url) window.location.href = data.url
}