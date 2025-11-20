import { Route, Routes, Link } from 'react-router-dom'
import Home from './pages/Home'
import ProductList from './pages/ProductList'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Profile from './pages/Profile'
import OrderConfirm from './pages/OrderConfirm'
import OrderList from './pages/OrderList'
import Favorites from './pages/Favorites'
import OrderDetail from './pages/OrderDetail'
import AfterSales from './pages/AfterSales'
import Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/order/confirm" element={<OrderConfirm />} />
          <Route path="/orders" element={<OrderList />} />
          <Route path="/order/detail/:id" element={<OrderDetail />} />
          <Route path="/aftersales" element={<AfterSales />} />
          <Route path="*" element={<div className="text-center"><div className="title">页面不存在</div><Link to="/" className="btn btn-primary mt-4 inline-block">返回首页</Link></div>} />
        </Routes>
      </main>
      <BackToTop />
    </div>
  )
}