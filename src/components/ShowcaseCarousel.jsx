import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    src: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=75',
    alt: 'Solar panels installed on a rooftop',
    eyebrow: 'Solar Solutions',
    title: 'Rooftop Solar for Homes',
    text: 'Cut your electricity bills with clean, reliable solar power.',
  },
  {
    src: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1600&q=75',
    alt: 'Outdoor CCTV security camera on a wall',
    eyebrow: 'CCTV Security',
    title: 'Smart Surveillance',
    text: 'Keep an eye on what matters with HD cameras and mobile viewing.',
  },
  {
    src: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1600&q=75',
    alt: 'Residential solar panel array',
    eyebrow: 'Clean Energy',
    title: 'Power for Every Need',
    text: 'Custom solar systems sized for your home or business.',
  },
  {
    src: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1600&q=75',
    alt: 'Security camera monitoring a property',
    eyebrow: 'Peace of Mind',
    title: 'Protection Day & Night',
    text: 'Clear footage and dependable monitoring, around the clock.',
  },
  {
    src: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1600&q=75',
    alt: 'Close-up of solar panels',
    eyebrow: 'Trusted Service',
    title: 'Genuine Products, Neat Work',
    text: 'Quality brands installed by experienced local technicians.',
  },
]

export default function ShowcaseCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef(null)

  const goTo = useCallback((i) => {
    setIndex((i + slides.length) % slides.length)
  }, [])

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length)
  }, [])

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduce) return
    timerRef.current = setInterval(next, 2500)
    return () => clearInterval(timerRef.current)
  }, [paused, next])

  return (
    <section className="py-10 sm:py-14 bg-[var(--bg)]" aria-label="Highlights">
      <div className="container-wrap">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-[var(--muted)] mb-2">What We Do</p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[var(--ink)] tracking-tight">
              Solar &amp; security, <span className="text-[#C98700]">done right</span>
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="h-11 w-11 inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] hover:border-[#F5B301] hover:text-[#C98700] transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="h-11 w-11 inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] hover:border-[#F5B301] hover:text-[#C98700] transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-alt)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false) }}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((s) => (
              <article key={s.title} className="relative min-w-full w-full h-[280px] sm:h-[420px] lg:h-[480px]">
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/5" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                  <p className="text-[#FFD166] text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase mb-2">{s.eyebrow}</p>
                  <h3 className="font-heading text-white text-2xl sm:text-4xl font-bold leading-tight">{s.title}</h3>
                  <p className="mt-3 text-white/85 text-sm sm:text-base leading-relaxed max-w-xl">{s.text}</p>
                </div>
              </article>
            ))}
          </div>

          <button
            onClick={prev}
            aria-label="Previous slide"
            className="sm:hidden absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/90 text-[var(--ink)] shadow-md"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="sm:hidden absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/90 text-[var(--ink)] shadow-md"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-4">
          {slides.map((s, i) => (
            <button
              key={s.title}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-all ${i === index ? 'w-7 bg-[#F5B301]' : 'w-2.5 bg-[var(--line)] hover:bg-[#D99500]/50'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
