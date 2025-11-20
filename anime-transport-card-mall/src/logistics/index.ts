import { LogisticsAdapter } from './provider'
import { generateNextEvent as mockNext } from './adapterMock'

type ProviderKey = 'mock'
const key: ProviderKey = (import.meta.env.VITE_LOGISTICS_PROVIDER as ProviderKey) || 'mock'

const adapters: Record<ProviderKey, LogisticsAdapter> = {
  mock: { next: mockNext }
}

export function generateNextEvent(events: import('../types').TrackingEvent[]) {
  return adapters[key].next(events)
}