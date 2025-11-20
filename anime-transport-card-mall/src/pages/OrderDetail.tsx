import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useOrderStore } from '../store/order'
import SafeImage from '../components/SafeImage'
import { useCartStore } from '../store/cart'
import { generateNextEvent } from '../logistics'

export default function OrderDetail() {
  const { id } = useParams()
  const { orders, updateStatus, addTrackingEvent } = useOrderStore()
  const add = useCartStore(s=>s.addItem)
  const o = orders.find(x => x.id === id)
  if (!o) return <div className="title">订单不存在</div>
  const nextStatus = o.status === 'pending_payment' ? 'paid' : o.status === 'paid' ? 'shipped' : o.status === 'shipped' ? 'completed' : 'completed'
  const [auto, setAuto] = useState(false)
  const [freq, setFreq] = useState(3000)
  useEffect(() => {
    if (o.status !== 'shipped' || !o.logistics) return
    const t1 = setTimeout(()=>addTrackingEvent(o.id, { time: Date.now(), status: '已揽件', desc: '快递员已取件' }), 1000)
    const t2 = setTimeout(()=>addTrackingEvent(o.id, { time: Date.now(), status: '运输中', desc: '包裹在运输途中' }), 2000)
    const t3 = setTimeout(()=>addTrackingEvent(o.id, { time: Date.now(), status: '派送中', desc: '快递员正在派送' }), 3000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [o.status, o.logistics])
  useEffect(() => {
    if (!auto || o.status !== 'shipped' || !o.logistics) return
    const timer = setInterval(() => {
      const ev = generateNextEvent(o.logistics!.events)
      if (ev) addTrackingEvent(o.id, ev)
      else clearInterval(timer)
    }, freq)
    return () => clearInterval(timer)
  }, [auto, freq, o.status, o.logistics])
  return (
    <div className="max-w-2xl mx-auto">
      <div className="title">订单详情</div>
      <div className="card p-4 mt-4">
        <div className="font-semibold text-gray-900">订单号 {o.id}</div>
        <div className="text-gray-900 mt-2">金额 ¥{o.total.toFixed(2)}</div>
        {o.address && (
          <div className="mt-2 text-gray-900">地址 {o.address.receiver} {o.address.phone}，{o.address.detail}</div>
        )}
        <div className="mt-4 grid grid-cols-4 gap-2">
          {['pending_payment','paid','shipped','completed'].map(s => (
            <div key={s} className={`text-center py-2 rounded-xl ${o.status===s?'bg-purple-100 text-purple-500':'bg-gray-100 text-gray-900'}`}>{s}</div>
          ))}
        </div>
        <button className="btn btn-primary w-full mt-4" onClick={()=>updateStatus(o.id, nextStatus as any)}>推进状态</button>
        {o.logistics && (
          <div className="mt-4">
            <div className="font-semibold text-gray-900">物流信息 {o.logistics.company} {o.logistics.trackingNo}</div>
            <div className="flex items-center gap-2 mt-2">
              <button className="btn btn-sky" onClick={()=>{ const ev = generateNextEvent(o.logistics!.events); if (ev) addTrackingEvent(o.id, ev) }}>刷新物流</button>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={auto} onChange={e=>setAuto(e.target.checked)} /> 自动刷新
              </label>
              <select value={freq} onChange={e=>setFreq(Number(e.target.value))} className="border rounded-xl px-2 py-1">
                <option value={2000}>2秒</option>
                <option value={3000}>3秒</option>
                <option value={5000}>5秒</option>
              </select>
            </div>
            <button className="btn btn-sky mt-2" onClick={()=>{ const ev = generateNextEvent(o.logistics!.events); if (ev) addTrackingEvent(o.id, ev) }}>刷新物流</button>
            <div className="mt-2 grid gap-2">
              {o.logistics.events.map(ev => (
                <div key={ev.time} className="card p-3">
                  <div className="font-semibold text-gray-900">{ev.status}</div>
                  <div className="text-gray-900">{new Date(ev.time).toLocaleString()} · {ev.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="card p-4 mt-4">
        <div className="font-semibold text-gray-900">商品</div>
        <div className="mt-2 grid gap-2">
          {o.items.map(i => (
            <div key={i.product.id} className="flex items-center gap-3">
              <SafeImage src={i.product.image} className="w-16 h-16 rounded-xl object-cover" />
              <div className="flex-1">
                <div className="text-gray-900">{i.product.name}</div>
                <div className="text-purple-500">¥{i.product.price.toFixed(2)} × {i.quantity}</div>
              </div>
            </div>
          ))}
        </div>
        <button className="btn btn-sky w-full mt-4" onClick={()=>{ o.items.forEach(i => add(i.product, i.quantity)); window.location.href = '/cart' }}>再次购买</button>
      </div>
      <div className="flex gap-2 mt-4">
        <Link to="/orders" className="btn btn-sky inline-block">返回订单列表</Link>
        <Link to={`/aftersales?orderId=${o.id}`} className="btn btn-primary inline-block">申请售后</Link>
      </div>
    </div>
  )
}