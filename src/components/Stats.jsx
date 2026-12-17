import { useEffect, useState } from 'react'
import { site } from '../config/site'
import { useInView } from '../hooks/useInView'

function Counter({ value, suffix, start }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!start) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      const raf = requestAnimationFrame(() => setN(value))
      return () => cancelAnimationFrame(raf)
    }
    let raf
    const duration = 1800
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setN(Math.round(ease * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, value])
  return <>{n}{suffix}</>
}

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  return (
    <section className="relative -mt-2 z-10 pb-8" aria-label="Key stats">
      <div className="container-wrap">
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {site.stats.map((s) => (
            <div
              key={s.label}
              className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 sm:p-8 text-center shadow-[var(--shadow)]"
            >
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#C98700]">
                <Counter value={s.value} suffix={s.suffix} start={inView} />
              </div>
              <div className="mt-2 text-[13px] sm:text-sm font-medium text-[var(--muted)] leading-snug">{s.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
