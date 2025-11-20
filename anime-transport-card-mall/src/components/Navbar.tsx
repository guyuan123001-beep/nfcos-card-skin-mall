import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useCartStore } from '../store/cart'
import { useFavStore } from '../store/favorites'
import UserMenu from './UserMenu'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const count = useCartStore(s=>s.items.reduce((n,i)=>n+i.quantity,0))
  const favCount = useFavStore(s=>s.ids.length)
  return (
    <header className="bg-gradient-to-r from-pink-500 to-purple-500 text-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">二次元交通卡</Link>
        <button className="md:hidden btn btn-sky" onClick={()=>setOpen(v=>!v)}>菜单</button>
        <nav className={`md:flex items-center gap-6 ${open?'flex':'hidden'}`}>
          <NavLink to="/" className={({isActive})=>`hover:opacity-90 ${isActive?'font-bold':''}`}>首页</NavLink>
          <NavLink to="/products" className={({isActive})=>`hover:opacity-90 ${isActive?'font-bold':''}`}>商品</NavLink>
          <NavLink to="/favorites" className={({isActive})=>`relative hover:opacity-90 ${isActive?'font-bold':''}`}>
            收藏夹
            {favCount>0 && <span className="absolute -top-2 -right-3 badge">{favCount}</span>}
          </NavLink>
          <NavLink to="/cart" className={({isActive})=>`relative hover:opacity-90 ${isActive?'font-bold':''}`}>
            购物车
            {count>0 && <span className="absolute -top-2 -right-3 badge">{count}</span>}
          </NavLink>
          <UserMenu />
        </nav>
      </div>
    </header>
  )
}