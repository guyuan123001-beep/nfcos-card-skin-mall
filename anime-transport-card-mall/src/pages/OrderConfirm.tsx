import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useCartStore } from '../store/cart'
import { useOrderStore } from '../store/order'
import { pay } from '../payment'
import { useUserStore } from '../store/user'
import { useProductStore } from '../store/product'
import { useCouponStore } from '../store/coupons'
import { useToast } from '../components/Toast'

export default function OrderConfirm() {
  const cart = useCartStore()
  const orderStore = useOrderStore()
  const userStore = useUserStore()
  const productStore = useProductStore()
  const couponStore = useCouponStore()
  const { show } = useToast()
  const couponList = useCouponStore(s=>s.coupons)
  const nav = useNavigate()
  const [params] = useSearchParams()
  const [orderId, setOrderId] = useState<string>()
  const [addrId, setAddrId] = useState<string | undefined>(undefined)
  const [coupon, setCoupon] = useState('')
  const total = cart.total()
  const detail = coupon ? couponStore.validateDetailed(coupon, { isVip: !!userStore.user && userStore.user.vipLevel > 0 }) : { rate: 0 }
  const discountRate = detail.rate
  const payable = Math.max(0, total * (1 - discountRate))
  const discountAmount = total - payable
  useEffect(() => {
    if (cart.items.length === 0) return
    const o = orderStore.createOrder()
    setOrderId(o.id)
    const def = userStore.addresses.find(a => a.default)
    if (def) setAddrId(def.id)
    else if (userStore.addresses.length > 0) setAddrId(userStore.addresses[0].id)
  }, [])
  useEffect(() => {
    const success = params.get('success')
    const canceled = params.get('canceled')
    if (success === '1') {
      show('支付成功')
    }
    if (canceled === '1') {
      show('已取消支付')
    }
  }, [params])
  if (cart.items.length === 0) return <div className="title">请先添加商品到购物车</div>
  const onPay = async () => {
    if (!orderId) return
    if (!userStore.user) { nav('/profile'); return }
    const address = userStore.addresses.find(a => a.id === addrId)
    if (!address) return
    orderStore.setAddress(orderId, address)
    try {
      await pay(cart.items, () => {
        orderStore.updateStatus(orderId!, 'paid')
        const spend = payable
        useUserStore.getState().addSpend(spend)
        cart.items.forEach(i => productStore.decrementStock(i.product.id, i.quantity))
        cart.clear()
        nav('/orders')
      })
    } catch (e) {
      orderStore.updateStatus(orderId, 'paid')
      cart.clear()
      nav('/orders')
    }
  }
  return (
    <div className="max-w-xl mx-auto card p-6">
      <div className="title">订单确认</div>
      <div className="mt-4 text-gray-900">共 {cart.items.length} 件商品</div>
      <div className="mt-2 text-gray-900">商品金额：¥{total.toFixed(2)}</div>
      <div className="mt-2 text-gray-900">优惠券：
        <input value={coupon} onChange={e=>setCoupon(e.target.value)} placeholder="输入优惠码，如 ANIME10" className="border rounded-xl px-3 py-2 ml-2" />
        {coupon && discountRate===0 && <span className="badge ml-2">{detail.reason || '不可用'}</span>}
        {coupon && discountRate>0 && <span className="badge ml-2">已应用 {Math.round(discountRate*100)}% 折扣</span>}
        <div className="mt-2 flex flex-wrap gap-2">
          {couponList.map(c => (
            <button key={c.code} className="btn btn-sky" onClick={()=>setCoupon(c.code)}>{c.code}</button>
          ))}
          {coupon && <button className="btn btn-sky" onClick={()=>setCoupon('')}>清除优惠</button>}
        </div>
      </div>
      <div className="mt-2 text-gray-900">优惠金额：¥{discountAmount.toFixed(2)}</div>
      <div className="mt-2 text-gray-900">实付金额：¥{payable.toFixed(2)}</div>
      <div className="card p-4 mt-4">
        <div className="font-semibold text-gray-900">明细</div>
        <div className="mt-2 grid gap-2">
          {cart.items.map(i => (
            <div key={i.product.id} className="flex items-center justify-between">
              <div className="text-gray-900 truncate">{i.product.name}</div>
              <div className="text-gray-900">¥{i.product.price.toFixed(2)} × {i.quantity}</div>
              <div className="text-purple-500">¥{(i.product.price * i.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>
        <div className="mt-2 text-gray-900">合计：¥{total.toFixed(2)}</div>
        {discountAmount>0 && <div className="text-gray-900">优惠：¥{discountAmount.toFixed(2)}{coupon ? `（${coupon}）` : ''}</div>}
        <div className="text-gray-900">实付：¥{payable.toFixed(2)}</div>
        <div className="subtitle mt-2">优惠规则：每次仅可使用一张优惠券；VIP15需VIP用户；不可叠加其他优惠。</div>
      </div>
      <div className="title mt-6">收货地址</div>
      {!userStore.user ? (
        <div className="text-gray-900 mt-2">
          请先登录后选择地址
          <Link to="/profile?return=/order/confirm" className="btn btn-sky inline-block ml-2">去登录</Link>
        </div>
      ) : userStore.addresses.length === 0 ? (
        <div className="text-gray-900 mt-2">
          暂无地址，请在个人中心添加
          <a href="/profile" className="btn btn-sky inline-block ml-2">去添加地址</a>
        </div>
      ) : (
        <div className="mt-2 grid gap-2">
          {userStore.addresses.map(a => (
            <label key={a.id} className="card p-3 flex items-center gap-3">
              <input type="radio" checked={addrId===a.id} onChange={()=>setAddrId(a.id)} />
              <div>
                <div className="font-semibold text-gray-900">{a.receiver} {a.phone}</div>
                <div className="text-gray-900">{a.detail}</div>
              </div>
            </label>
          ))}
          {!addrId && <div className="badge">请选择收货地址</div>}
        </div>
      )}
      <div className="flex gap-2 mt-4">
        <Link to="/cart" className="btn btn-sky inline-block">返回购物车</Link>
        <button className="btn btn-primary w-full" disabled={!addrId} onClick={onPay}>支付</button>
      </div>
    </div>
  )
}