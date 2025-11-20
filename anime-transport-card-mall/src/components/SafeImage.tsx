import { useState } from 'react'

export default function SafeImage({ src, alt, className }: { src: string; alt?: string; className?: string }) {
  const [current, setCurrent] = useState(src)
  return (
    <img
      src={current}
      alt={alt || ''}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setCurrent('/placeholder.svg')}
    />
  )
}