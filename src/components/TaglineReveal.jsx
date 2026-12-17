import { useEffect, useRef } from 'react'

// Cada palabra pasa de tono apagado a color pleno al cruzar la línea de activación
export default function TaglineReveal({ lines, hot = [] }) {
  const ref = useRef(null)
  useEffect(() => {
    const words = ref.current.querySelectorAll('.tw')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      words.forEach((w) => w.classList.add('on'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target) }
      })
    }, { rootMargin: '0px 0px -40% 0px' })
    words.forEach((w) => io.observe(w))
    return () => io.disconnect()
  }, [])
  return (
    <h2 ref={ref} className="tagline heading-2">
      {lines.map((line, i) => (
        <span className="d-block" key={i}>
          {line.split(' ').map((w, j) => (
            <span key={j}><span className={`tw ${hot.some((h) => w.startsWith(h)) ? 'tw-hot' : ''}`} style={{ '--d': `${j * 40}ms` }}>{w}</span> </span>
          ))}
        </span>
      ))}
    </h2>
  )
}
