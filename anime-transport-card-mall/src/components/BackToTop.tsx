import { useEffect, useState } from 'react'

export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const h = () => setShow(window.scrollY > 300)
    window.addEventListener('scroll', h)
    h()
    return () => window.removeEventListener('scroll', h)
  }, [])
  if (!show) return null
  return (
    <button className="fixed bottom-6 right-6 btn btn-sky" onClick={()=>window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
  )
}