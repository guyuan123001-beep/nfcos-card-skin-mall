import { Link } from 'react-router-dom'
import { products } from '../mock/products'
import ProductCard from '../components/ProductCard'
import SafeImage from '../components/SafeImage'
import { useRecentStore } from '../store/recent'
import { useProductStore } from '../store/product'
import Carousel from '../components/Carousel'
import { banners } from '../config/banners'

export default function Home() {
  const recentIds = useRecentStore(s=>s.list())
  const clearRecent = useRecentStore(s=>s.clear)
  const ps = useProductStore(s=>s.products)
  return (
    <div>
      <section>
        <Carousel slides={banners} />
      </section>
      <section className="mt-8">
        <div className="title">热门商品</div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {[...ps].sort((a,b)=>(b.sold||0)-(a.sold||0)).slice(0,8).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
      {recentIds.length>0 && (
        <section className="mt-8">
          <div className="title">最近浏览</div>
          <button className="btn btn-sky mt-2" onClick={clearRecent}>清除最近浏览</button>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
            {recentIds.map(id => {
              const p = ps.find(x => x.id === id)
              return p ? <ProductCard key={p.id} product={p} /> : null
            })}
          </div>
        </section>
      )}
    </div>
  )
}