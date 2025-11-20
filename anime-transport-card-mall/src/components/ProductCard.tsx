import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cart'
import { useFavStore } from '../store/favorites'
import { useUserStore } from '../store/user'
import { useToast } from './Toast'
import SafeImage from './SafeImage'
import { Product } from '../types/index'

export default function ProductCard({ product }: { product: Product }) {
  const add = useCartStore(s=>s.addItem)
  const favs = useFavStore()
  const { user } = useUserStore()
  const { show } = useToast()
  return (
    <div className="card overflow-hidden relative">
      {product.limited && <span className="badge absolute top-2 left-2">限量</span>}
      {product.stock>0 && product.stock<=10 && <span className="badge absolute top-2 left-20 bg-red-100 text-red-500">库存紧张</span>}
      <Link to={`/product/${product.id}`}>
        <SafeImage src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
      </Link>
      <div className="p-3">
        <div className="text-gray-900 font-semibold truncate">{product.name}</div>
        <div className="subtitle mt-1">库存 {product.stock}</div>
        <div className="flex items-center justify-between mt-2">
          <div className="text-purple-500 font-bold">¥{product.price.toFixed(2)}</div>
          <button className="btn btn-primary" disabled={(product.limited && (!user || user.vipLevel===0)) || product.stock===0} onClick={()=>{add(product,1); show?.('已加入购物车')}}>{product.stock===0 ? '已售罄' : product.limited ? (user && user.vipLevel>0 ? '加入购物车' : 'VIP专享') : '加入购物车'}</button>
        </div>
      </div>
      <button aria-label="收藏" className="absolute top-2 right-2 btn btn-sky" onClick={()=>{ const before = favs.has(product.id); favs.toggle(product.id); show(before ? '已取消收藏' : '已收藏') }}>
        {favs.has(product.id) ? '已收藏' : '收藏'}
      </button>
    </div>
  )
}