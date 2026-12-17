import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import Logo from './Logo'
import { site, navLinks } from '../config/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive('#' + e.target.id) })
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const navSolid = scrolled || open

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        navSolid
          ? 'bg-[var(--nav)] backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border-b border-[var(--line)]'
          : 'bg-white/70 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <nav className="container-wrap flex items-center justify-between min-h-[76px] py-2" aria-label="Primary">
        <a href="#home" onClick={(e) => { e.preventDefault(); go('#home') }} className="relative z-10 flex-shrink-0 min-w-0">
          <Logo className="max-w-[150px] sm:max-w-[190px] md:max-w-none" size={52} variant="default" />
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => { e.preventDefault(); go(l.href) }}
              className={`px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors ${
                active === l.href
                  ? 'text-[#C98700]'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${site.phoneIntl}`}
            className="btn btn-sm btn-outline"
          >
            <Phone size={16} />
            <span className="hidden xl:inline">Call Now</span>
            <span className="xl:hidden">Call</span>
          </a>
          <a
            href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("Hi Bee Associates, I'd like to know more about your services.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2 flex-shrink-0">
          <a
            href={`tel:${site.phoneIntl}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-white/80 text-[var(--ink)] transition-all"
            aria-label="Call now"
          >
            <Phone size={18} />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-white/80 text-[var(--ink)] transition-all"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          open ? 'max-h-[80vh] border-t border-[var(--line)]' : 'max-h-0'
        }`}
      >
        <div className="bg-[var(--surface)]/98 backdrop-blur-xl px-6 py-6">
          <div className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => { e.preventDefault(); go(l.href) }}
                className={`px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                  active === l.href
                    ? 'bg-amber-50 text-[#D99500]'
                    : 'text-[var(--ink)] hover:bg-[var(--bg-alt)]'
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <a href={`tel:${site.phoneIntl}`} className="btn btn-outline justify-center">
              <Phone size={16} /> Call Now
            </a>
            <a
              href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("Hi Bee Associates, I'd like to know more about your services.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary justify-center"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
