import { useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { galleryItems } from '../data/gallery'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'solar', label: 'Solar' },
  { id: 'cctv', label: 'CCTV' },
]

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null) // index in filtered list

  const items = filter === 'all' ? galleryItems : galleryItems.filter((i) => i.category === filter)

  const close = () => setLightbox(null)
  const prev = () => setLightbox((i) => (i === null ? null : (i - 1 + items.length) % items.length))
  const next = () => setLightbox((i) => (i === null ? null : (i + 1) % items.length))

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowLeft') setLightbox((i) => (i === null ? null : (i - 1 + items.length) % items.length))
      if (e.key === 'ArrowRight') setLightbox((i) => (i === null ? null : (i + 1) % items.length))
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [lightbox, items.length])

  const selectFilter = (id) => {
    setFilter(id)
    setLightbox(null)
  }

  return (
    <section id="gallery" className="section-pad" aria-labelledby="gallery-heading">
      <div className="container-wrap">
        <SectionHeading
          label="Our Work"
          title="Installations that"
          accent="speak for themselves"
          description="A look at the kind of solar and CCTV work we do. Replace these with your real project photos anytime."
          center
        />

        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => selectFilter(f.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                filter === f.id
                  ? 'bg-[#F5B301] text-[#1a1400] border-[#F5B301]'
                  : 'bg-transparent text-[var(--muted)] border-[var(--line)] hover:border-[#F5B301] hover:text-[var(--ink)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setLightbox(idx)}
              className="group relative rounded-2xl overflow-hidden border border-[var(--line)] bg-[var(--bg-alt)] aspect-[4/3] text-left focus-visible:outline-2 focus-visible:outline-[#F5B301]"
              aria-label={`Open image: ${item.title}`}
            >
              <img
                src={item.thumb}
                alt={item.alt}
                loading="lazy"
                width="700"
                height="525"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white border border-white/30">
                  <ZoomIn size={24} />
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#F5B301] text-[#1a1400] text-[11px] font-bold uppercase tracking-wider mb-2">
                  {item.category}
                </span>
                <p className="text-white font-heading font-bold text-lg leading-tight">{item.title}</p>
                <p className="text-white/70 text-sm mt-1">{item.location}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[var(--muted)]/70">
          * Sample project images for display. Replace with real Bee Associates photos in <code className="font-mono">src/data/gallery.js</code>.
        </p>
      </div>

      {/* Lightbox */}
      {lightbox !== null && items[lightbox] && (
        <div
          className="fixed inset-0 z-[120] bg-black/90 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={(e) => { if (e.target === e.currentTarget) close() }}
        >
          <button onClick={close} aria-label="Close" className="absolute top-4 right-4 sm:top-6 sm:right-6 h-12 w-12 inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10">
            <X size={24} />
          </button>
          <button onClick={prev} aria-label="Previous image" className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 h-12 w-12 inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10">
            <ChevronLeft size={26} />
          </button>
          <button onClick={next} aria-label="Next image" className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 h-12 w-12 inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10">
            <ChevronRight size={26} />
          </button>
          <figure className="max-w-5xl w-full max-h-full flex flex-col items-center">
            <img
              src={items[lightbox].src}
              alt={items[lightbox].alt}
              className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
            />
            <figcaption className="mt-4 text-center">
              <p className="text-white font-heading font-semibold text-lg">{items[lightbox].title}</p>
              <p className="text-white/60 text-sm">{items[lightbox].location} &bull; {items[lightbox].category.toUpperCase()}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
