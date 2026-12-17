import { brands } from '../data/content'

export default function Brands() {
  // duplicate for seamless marquee
  const list = [...brands, ...brands]
  return (
    <section className="py-14 border-y border-[var(--line)] bg-[var(--surface)]" aria-labelledby="brands-heading">
      <div className="container-wrap">
        <p className="text-center text-sm font-semibold tracking-widest uppercase text-[var(--muted)] mb-10">
          Brands &amp; Products We Work With
        </p>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[var(--surface)] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[var(--surface)] to-transparent z-10 pointer-events-none" />
          <div className="marquee-track flex items-center gap-12 sm:gap-16 lg:gap-20 w-max py-2">
            {list.map((b, i) => (
              <div
                key={`${b.name}-${i}`}
                className="flex items-center justify-center shrink-0 px-2"
                aria-hidden={i >= brands.length ? 'true' : undefined}
              >
                <img
                  src={b.logo}
                  alt={b.name}
                  loading="lazy"
                  decoding="async"
                  className="h-10 sm:h-12 md:h-14 w-auto max-w-[140px] sm:max-w-[160px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
      <style>{`
        .marquee-track { animation: marquee 28s linear infinite; }
        .marquee-track:hover { animation-play-state: paused; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; flex-wrap: wrap; width: auto; justify-content: center; gap: 2rem; } }
      `}</style>
    </section>
  )
}
