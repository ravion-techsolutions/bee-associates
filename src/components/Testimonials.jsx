import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { testimonials } from '../data/content'

function getPerView() {
  if (typeof window === 'undefined') return 1
  return window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1
}

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [perView, setPerView] = useState(getPerView)

  useEffect(() => {
    const calc = () => setPerView(getPerView())
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])

  const maxIndex = Math.max(0, testimonials.length - perView)
  const safeIndex = Math.min(index, maxIndex)
  const go = (dir) => setIndex((i) => Math.min(maxIndex, Math.max(0, i + dir)))

  // touch swipe
  const [touchStart, setTouchStart] = useState(null)
  const onTouchStart = (e) => setTouchStart(e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touchStart === null) return
    const diff = touchStart - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1)
    setTouchStart(null)
  }

  return (
    <section className="section-pad bg-[var(--bg-alt)]" aria-labelledby="testimonials-heading">
      <div className="container-wrap">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <SectionHeading
            label="Testimonials"
            title="Trusted by local"
            accent="homes & businesses"
            description="Here’s what customers value about working with us. (Sample reviews — replace with your real ones.)"
          />
          <div className="flex items-center gap-3 md:pb-14">
            <button onClick={() => go(-1)} disabled={safeIndex === 0} aria-label="Previous testimonial" className="h-12 w-12 inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[#F5B301] hover:text-[#D99500] disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => go(1)} disabled={safeIndex >= maxIndex} aria-label="Next testimonial" className="h-12 w-12 inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[#F5B301] hover:text-[#D99500] disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${safeIndex * (100 / perView)}%)` }}
          >
            {testimonials.map((t, i) => (
              <div key={i} className="flex-shrink-0 px-2 sm:px-3" style={{ width: `${100 / perView}%` }}>
                <div className="h-full bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-7 shadow-[var(--shadow)] flex flex-col">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex gap-1 text-[#F5B301]">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} size={16} fill={s < t.rating ? 'currentColor' : 'none'} className={s < t.rating ? '' : 'text-gray-300'} />
                      ))}
                    </div>
                    <Quote size={28} className="text-[#F5B301]/25" />
                  </div>
                  <p className="text-[var(--muted)] leading-relaxed text-[15px] flex-1">“{t.text}”</p>
                  <div className="mt-6 pt-5 border-t border-[var(--line)] flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-gradient-to-br from-[#F5B301] to-[#D99500] flex items-center justify-center text-[#1a1400] font-bold font-heading">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-heading font-bold text-[var(--ink)] text-[15px]">{t.name}</p>
                      <p className="text-xs text-[var(--muted)]">{t.location} &bull; {t.service}</p>
                    </div>
                    <span className="ml-auto text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]/60 bg-[var(--bg-alt)] px-2 py-1 rounded">Sample</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide group ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${i === safeIndex ? 'w-7 bg-[#F5B301]' : 'w-2.5 bg-[var(--line)] hover:bg-[#F5B301]/50'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
