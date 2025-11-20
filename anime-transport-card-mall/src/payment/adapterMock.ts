import { CartItem } from '../types'

export async function payMock(items: CartItem[], onSuccess: () => void) {
  setTimeout(onSuccess, 500)
}