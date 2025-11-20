import { Link, useLocation } from 'react-router-dom'
import { useUserStore } from '../store/user'

export default function UserMenu() {
  const { user, logout } = useUserStore()
  const loc = useLocation()
  if (!user) {
    const ret = encodeURIComponent(loc.pathname)
    return (
      <Link to={`/profile?return=${ret}`} className="btn btn-sky">登录</Link>
    )
  }
  return (
    <div className="relative group">
      <button className="btn btn-sky">{user.nickname}</button>
      <div className="absolute right-0 mt-2 hidden group-hover:block bg-white text-gray-900 rounded-xl shadow-card min-w-40">
        <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">个人中心</Link>
        <button className="block w-full text-left px-4 py-2 hover:bg-gray-100" onClick={logout}>退出登录</button>
      </div>
    </div>
  )
}