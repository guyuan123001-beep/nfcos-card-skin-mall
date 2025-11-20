import { useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { useAfterSalesStore } from '../store/aftersales'
import { useOrderStore } from '../store/order'
import { useToast } from '../components/Toast'

export default function AfterSales() {
  const [params] = useSearchParams()
  const orderIdParam = params.get('orderId') || ''
  const as = useAfterSalesStore()
  const orders = useOrderStore(s=>s.orders)
  const [orderId, setOrderId] = useState(orderIdParam)
  const [type, setType] = useState<'refund'|'exchange'>('refund')
  const [reason, setReason] = useState('')
  const { show } = useToast()
  const submit = () => {
    if (!orderId || !reason) return
    const o = orders.find(x => x.id === orderId)
    if (!o) { show('订单不存在'); return }
    if (o.status === 'pending_payment') { show('订单未支付，无法售后'); return }
    if (Date.now() - o.createdAt > 15 * 24 * 60 * 60 * 1000) { show('超出售后期限'); return }
    as.add({ id: Date.now().toString(), orderId, type, reason, status: 'pending', createdAt: Date.now() })
    setReason('')
    show('售后申请已提交')
  }
  const list = orderId ? as.listByOrder(orderId) : as.tickets
  return (
    <div className="max-w-2xl mx-auto">
      <div className="title">售后中心</div>
      <div className="card p-4 mt-4">
        <div className="font-semibold text-gray-900">提交售后申请</div>
        <div className="grid gap-2 mt-2">
          <select value={orderId} onChange={e=>setOrderId(e.target.value)} className="border rounded-xl px-3 py-2">
            <option value="">选择订单</option>
            {orders.map(o => <option key={o.id} value={o.id}>{o.id}</option>)}
          </select>
          <select value={type} onChange={e=>setType(e.target.value as any)} className="border rounded-xl px-3 py-2">
            <option value="refund">退款</option>
            <option value="exchange">换货</option>
          </select>
          <input value={reason} onChange={e=>setReason(e.target.value)} placeholder="问题描述" className="border rounded-xl px-3 py-2" />
          <button className="btn btn-primary" onClick={submit}>提交</button>
        </div>
      </div>
      <div className="card p-4 mt-4">
        <div className="font-semibold text-gray-900">售后记录</div>
        <div className="grid gap-2 mt-2">
          {list.length===0 ? (
            <div className="text-gray-900">暂无记录</div>
          ) : list.map(t => (
            <div key={t.id} className="card p-3">
              <div className="flex items-center justify-between">
                <div className="font-semibold text-gray-900">订单 {t.orderId} · {t.type}</div>
                <div className="badge">{t.status}</div>
              </div>
              <div className="text-gray-900 mt-1">{t.reason}</div>
              <div className="flex gap-2 mt-2">
                <button className="btn btn-sky" disabled={t.status==='resolved'||t.status==='rejected'} onClick={()=>as.updateStatus(t.id, 'processing')}>受理</button>
                <button className="btn btn-primary" disabled={t.status==='resolved'||t.status==='rejected'} onClick={()=>as.updateStatus(t.id, 'resolved')}>已解决</button>
                <button className="btn btn-primary" disabled={t.status==='resolved'||t.status==='rejected'} onClick={()=>as.updateStatus(t.id, 'rejected')}>拒绝</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}