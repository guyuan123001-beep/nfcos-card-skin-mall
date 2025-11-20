import { Link, useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cart'
import SafeImage from '../components/SafeImage'

export default function Cart() {
  const { items, updateQuantity, removeItem, total, clear } = useCartStore()
  const nav = useNavigate()
  const t = total()
  return (
    <div>
      {items.length === 0 ? (
        <div className="text-center">
          <div className="title">购物车空空如也</div>
          <Link to="/products" className="btn btn-primary mt-4 inline-block">去逛逛</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 flex flex-col gap-4">
            {items.map(i => (
              <div key={i.product.id} className="card p-4 flex items-center gap-4">
                <SafeImage src={i.product.image} className="w-24 h-24 rounded-xl object-cover" />
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{i.product.name}</div>
                  <div className="text-purple-500">¥{i.product.price.toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="btn btn-sky" onClick={()=>updateQuantity(i.product.id, Math.max(1, i.quantity-1))}>-</button>
                  <div className="w-10 text-center">{i.quantity}</div>
                  <button className="btn btn-sky" onClick={()=>updateQuantity(i.product.id, i.quantity+1)}>+</button>
                </div>
                <button className="btn btn-primary" onClick={()=>removeItem(i.product.id)}>删除</button>
              </div>
            ))}
            <button className="btn btn-sky" onClick={clear}>清空购物车</button>
          </div>
          <div className="card p-4">
            <div className="title">订单汇总</div>
            <div className="mt-2 text-gray-900">商品金额：¥{t.toFixed(2)}</div>
            <button className="btn btn-primary w-full mt-4" onClick={()=>nav('/order/confirm')}>去结算</button>
          </div>
        </div>
      )}
    </div>
  )
}