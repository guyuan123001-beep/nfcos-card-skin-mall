import { useParams, useNavigate, Link } from 'react-router-dom'
import { products } from '../mock/products'
import { useCartStore } from '../store/cart'
import { useReviewStore } from '../store/reviews'
import SafeImage from '../components/SafeImage'
import { useProductStore } from '../store/product'
import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { useRecentStore } from '../store/recent'
import { useToast } from '../components/Toast'
import { useUserStore } from '../store/user'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === id)
  const add = useCartStore(s=>s.addItem)
  const reviews = useReviewStore(s=>s.list(id || ''))
  const addReview = useReviewStore(s=>s.add)
  const [rating, setRating] = useState(5)
  const [content, setContent] = useState('')
  const nav = useNavigate()
  const { show } = useToast()
  const { user } = useUserStore()
  const store = useProductStore()
  const recent = useRecentStore()
  useEffect(() => {
    if (product) recent.add(product.id)
  }, [product])
  if (!product) return <div className="title">商品不存在</div>
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <SafeImage src={product.image} alt={product.name} className="w-full rounded-xl object-cover" />
      <div>
        <div className="title">{product.name}</div>
        <div className="mt-2 text-gray-900">¥{product.price.toFixed(2)}</div>
        <div className="mt-2 text-gray-900">库存 {product.stock}</div>
        <div className="mt-4 text-gray-900">{product.description}</div>
        <div className="flex gap-2 mt-6">
          <button className="btn btn-primary" disabled={(product.limited && (!user || user.vipLevel===0)) || product.stock===0} onClick={()=>{ add(product,1); show('已加入购物车') }}>加入购物车</button>
          <button className="btn btn-sky" disabled={(product.limited && (!user || user.vipLevel===0)) || product.stock===0} onClick={()=>{ add(product,1); nav('/order/confirm') }}>立即购买</button>
        </div>
      </div>
      <div className="md:col-span-2 mt-6">
        <div className="title">相关推荐</div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-2">
          {store.products.filter(p => p.category===product.category && p.id!==product.id).slice(0,4).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
      <div className="md:col-span-2">
        <div className="title mt-6">用户评价</div>
        <div className="grid gap-3 mt-2">
          {reviews.length===0 ? (
            <div className="text-gray-900">还没有评价</div>
          ) : reviews.map(r => (
            <div key={r.id} className="card p-3">
              <div className="font-semibold text-gray-900">{r.user} 评分 {r.rating}</div>
              <div className="text-gray-900 mt-1">{r.content}</div>
            </div>
          ))}
        </div>
        <div className="card p-4 mt-4">
          <div className="font-semibold text-gray-900">我要评价</div>
          <div className="mt-2 flex items-center gap-2">
            <select value={rating} onChange={e=>setRating(Number(e.target.value))} className="border rounded-xl px-3 py-2">
              {[5,4,3,2,1].map(n=> <option key={n} value={n}>{n}</option>)}
            </select>
            <input value={content} onChange={e=>setContent(e.target.value)} placeholder="评价内容" className="border rounded-xl px-3 py-2 flex-1" />
            <button className="btn btn-primary" onClick={()=>{ if(content) addReview({ id: Date.now().toString(), productId: product.id, user: '用户', rating, content, createdAt: Date.now() }); setContent('') }}>提交</button>
          </div>
        </div>
      </div>
    </div>
  )
}