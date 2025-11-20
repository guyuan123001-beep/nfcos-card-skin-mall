import { useFavStore } from '../store/favorites'
import { products } from '../mock/products'
import ProductCard from '../components/ProductCard'

export default function Favorites() {
  const ids = useFavStore(s=>s.ids)
  const list = products.filter(p => ids.includes(p.id))
  return (
    <div>
      <div className="title">收藏夹</div>
      {list.length===0 ? (
        <div className="text-gray-900 mt-4">还没有收藏的商品</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {list.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}