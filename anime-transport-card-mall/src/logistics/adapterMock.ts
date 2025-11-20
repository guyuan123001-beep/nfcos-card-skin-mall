import { TrackingEvent } from '../types'

const flow = ['包裹已出库','已揽件','运输中','派送中','已签收']

export function generateNextEvent(events: TrackingEvent[]): TrackingEvent | null {
  const last = events[0]?.status
  const idx = last ? flow.indexOf(last) : -1
  const next = flow[idx + 1] || null
  if (!next || next === '已签收') return null
  return { time: Date.now(), status: next, desc: next }
}