import { useEffect, useState } from 'react'
import SafeImage from './SafeImage'
import { Link } from 'react-router-dom'

type Slide = { id: string; image: string; title?: string; subtitle?: string; link?: string }

export default function Carousel({ slides, interval = 3000 }: { slides: Slide[]; interval?: number }) {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % slides.length), interval)
    return () => clearInterval(t)
  }, [slides.length, interval])
  const go = (i: number) => setIdx((i + slides.length) % slides.length)
  const s = slides[idx]
  const content = (
    <>
      <SafeImage src={s.image} className="w-full h-48 md:h-72 object-cover" />
      {(s.title || s.subtitle) && (
        <div className="absolute left-4 bottom-4 text-white">
          {s.title && <div className="text-xl md:text-2xl font-bold drop-shadow">{s.title}</div>}
          {s.subtitle && <div className="mt-1 drop-shadow">{s.subtitle}</div>}
        </div>
      )}
    </>
  )
  return (
    <div className="relative rounded-xl overflow-hidden">
      {s.link ? <Link to={s.link}>{content}</Link> : content}
      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        {slides.map((_, i) => (
          <button key={i} className={`w-2 h-2 rounded-full ${i===idx?'bg-white':'bg-white/60'}`} onClick={()=>go(i)} />
        ))}
      </div>
      <button className="absolute left-2 top-1/2 -translate-y-1/2 btn btn-sky" onClick={()=>go(idx-1)}>‹</button>
      <button className="absolute right-2 top-1/2 -translate-y-1/2 btn btn-sky" onClick={()=>go(idx+1)}>›</button>
    </div>
  )
}