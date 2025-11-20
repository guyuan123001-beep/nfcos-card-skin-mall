import { TrackingEvent } from '../types'

export type LogisticsAdapter = {
  next: (events: TrackingEvent[]) => TrackingEvent | null
}