import { useOrderStore } from '../store/order'
import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useSearchParams } from 'react-router-dom'

export default function OrderList() {
  const { orders } = useOrderStore()
  const [params] = useSearchParams()
  const success = params.get('success') === '1'
  const color = (s: string) => s==='paid' ? 'bg-sky-100 text-sky-500' : s==='shipped' ? 'bg-purple-100 text-purple-500' : s==='completed' ? 'bg-pink-100 text-pink-500' : s==='canceled' ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-900'
  const [filter, setFilter] = useState<'all'|'pending_payment'|'paid'|'shipped'|'completed'>('all')
  const list = useMemo(()=> orders.filter(o => filter==='all' ? true : o.status===filter), [orders, filter])
  return (
    <div>
      <div className="title">订单列表</div>
      {success && <div className="badge mt-2">支付成功</div>}
      <div className="flex gap-2 mt-2">
        {['all','pending_payment','paid','shipped','completed','canceled'].map(s => (
          <button key={s} className={`btn ${filter===s?'btn-primary':'btn-sky'}`} onClick={()=>setFilter(s as any)}>{s}</button>
        ))}
      </div>
      <div className="grid gap-4 mt-4">
        {list.length === 0 ? (
          <div className="text-gray-900">暂无订单</div>
        ) : list.map(o => (
          <div key={o.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-gray-900">订单号 {o.id}</div>
              <div className={`badge ${color(o.status)}`}>状态 {o.status}</div>
            </div>
            <div className="text-gray-900 mt-2">金额 ¥{o.total.toFixed(2)}</div>
            <Link to={`/order/detail/${o.id}`} className="btn btn-sky mt-2 inline-block">查看详情</Link>
            {o.status!=='canceled' && <Link to={`/aftersales?orderId=${o.id}`} className="btn btn-primary mt-2 inline-block">申请售后</Link>}
            {o.status==='pending_payment' && <button className="btn btn-sky mt-2 inline-block" onClick={()=>useOrderStore.getState().updateStatus(o.id, 'canceled')}>取消订单</button>}
          </div>
        ))}
      </div>
    </div>
  )
}