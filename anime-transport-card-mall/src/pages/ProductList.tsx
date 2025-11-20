import { useEffect, useMemo, useState } from 'react'
import { useProductStore } from '../store/product'
import ProductCard from '../components/ProductCard'
import Skeleton from '../components/Skeleton'

export default function ProductList() {
  const ps = useProductStore(s=>s.products)
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('全部')
  const [sort, setSort] = useState<'none'|'priceAsc'|'priceDesc'|'soldDesc'|'timeDesc'>('none')
  const [minPrice, setMinPrice] = useState<string>('')
  const [maxPrice, setMaxPrice] = useState<string>('')
  const [inStock, setInStock] = useState<boolean>(false)
  const [onlyLimited, setOnlyLimited] = useState<boolean>(false)
  const [stockStatus, setStockStatus] = useState<'all'|'enough'|'low'|'soldout'>('all')
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(()=>setLoading(false), 600); return ()=>clearTimeout(t) }, [])
  const list = useMemo(() => {
    const min = minPrice ? Number(minPrice) : undefined
    const max = maxPrice ? Number(maxPrice) : undefined
    const base = ps.filter(p => (
      (cat === '全部' || p.category === cat) &&
      p.name.includes(q) &&
      (min===undefined || p.price >= min) &&
      (max===undefined || p.price <= max) &&
      (!inStock || p.stock > 0) &&
      (!onlyLimited || !!p.limited)
    ))
    const filtered = base.filter(p => {
      if (stockStatus === 'enough') return p.stock > 10
      if (stockStatus === 'low') return p.stock > 0 && p.stock <= 10
      if (stockStatus === 'soldout') return p.stock === 0
      return true
    })
    const sorted = [...filtered]
    if (sort === 'priceAsc') sorted.sort((a,b)=>a.price-b.price)
    else if (sort === 'priceDesc') sorted.sort((a,b)=>b.price-a.price)
    else if (sort === 'soldDesc') sorted.sort((a,b)=>(b.sold||0)-(a.sold||0))
    else if (sort === 'timeDesc') sorted.sort((a,b)=>(b.addedAt||0)-(a.addedAt||0))
    return sorted
  }, [q, cat, sort, minPrice, maxPrice, inStock, onlyLimited, stockStatus, ps])
  const suggest = useMemo(() => q ? ps.filter(p => p.name.toLowerCase().includes(q.toLowerCase())).slice(0,5) : [], [q, ps])

  const [limit, setLimit] = useState(8)
  const more = () => setLimit(l => Math.min(l + 8, list.length))
  return (
    <div>
      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between relative">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="搜索商品" className="border rounded-xl px-3 py-2 w-full md:w-80" />
        {suggest.length>0 && (
          <div className="absolute top-12 left-0 w-full md:w-80 bg-white rounded-xl shadow-card z-10">
            {suggest.map(s => (
              <div key={s.id} className="px-3 py-2 cursor-pointer hover:bg-gray-100" onClick={()=>setQ(s.name)}>
                {s.name}
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-2">
        {['全部','动漫','游戏','IP'].map(c => (
          <button key={c} onClick={()=>setCat(c)} className={`btn ${cat===c?'btn-primary':'btn-sky'}`}>{c}</button>
        ))}
        <select value={sort} onChange={e=>setSort(e.target.value as any)} className="border rounded-xl px-3 py-2">
          <option value="none">综合</option>
          <option value="priceAsc">价格↑</option>
          <option value="priceDesc">价格↓</option>
          <option value="soldDesc">销量</option>
          <option value="timeDesc">上架时间</option>
        </select>
        <div className="flex items-center gap-2">
          <input value={minPrice} onChange={e=>setMinPrice(e.target.value)} onBlur={()=>{
            if (minPrice && isNaN(Number(minPrice))) setMinPrice('')
            const min = Number(minPrice), max = Number(maxPrice)
            if (minPrice && !isNaN(Number(minPrice))) setMinPrice(String(Math.round(Number(minPrice))))
            if (minPrice && maxPrice && min > max) { setMinPrice(String(max)); setMaxPrice(String(min)) }
          }} placeholder="最低价" className="border rounded-xl px-3 py-2 w-24" />
          <span>-</span>
          <input value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} onBlur={()=>{
            if (maxPrice && isNaN(Number(maxPrice))) setMaxPrice('')
            const min = Number(minPrice), max = Number(maxPrice)
            if (maxPrice && !isNaN(Number(maxPrice))) setMaxPrice(String(Math.round(Number(maxPrice))))
            if (minPrice && maxPrice && min > max) { setMinPrice(String(max)); setMaxPrice(String(min)) }
          }} placeholder="最高价" className="border rounded-xl px-3 py-2 w-24" />
          <label className="flex items-center gap-2"><input type="checkbox" checked={inStock} onChange={e=>setInStock(e.target.checked)} /> 仅显示有货</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={onlyLimited} onChange={e=>setOnlyLimited(e.target.checked)} /> 仅显示限量</label>
          <select value={stockStatus} onChange={e=>setStockStatus(e.target.value as any)} className="border rounded-xl px-3 py-2">
            <option value="all">库存状态</option>
            <option value="enough">充足(&gt;10)</option>
            <option value="low">紧张(1-10)</option>
            <option value="soldout">售罄(0)</option>
          </select>
          <button className="btn btn-sky" onClick={()=>{ setMinPrice(''); setMaxPrice(''); setInStock(false); setOnlyLimited(false); setSort('none'); setQ(''); setCat('全部') }}>清除筛选</button>
        </div>
      </div>
      <div className="subtitle mt-2">共 {list.length} 件商品</div>
      {((minPrice && isNaN(Number(minPrice))) || (maxPrice && isNaN(Number(maxPrice))) || ((minPrice && maxPrice) && Number(minPrice) > Number(maxPrice))) && (
        <div className="badge mt-2">价格区间不合法</div>
      )}
      </div>
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {Array.from({ length: 8 }).map((_,i)=> (
            <div key={i} className="card overflow-hidden">
              <Skeleton className="w-full aspect-square" />
              <div className="p-3">
                <Skeleton className="h-4 w-3/4" />
                <div className="flex items-center justify-between mt-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-8 w-24" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        list.length === 0 ? (
          <div className="card p-6 mt-4 text-center">
            <div className="title">没有找到符合条件的商品</div>
            <button className="btn btn-sky mt-3" onClick={()=>{ setMinPrice(''); setMaxPrice(''); setInStock(false); setSort('none'); setQ(''); setCat('全部') }}>重置筛选</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
            {list.slice(0, limit).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )
      )}
      {!loading && limit < list.length && (
        <div className="flex justify-center mt-4">
          <button className="btn btn-sky" onClick={more}>加载更多</button>
        </div>
      )}
    </div>
  )
}