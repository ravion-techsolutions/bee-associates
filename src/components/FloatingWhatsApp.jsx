import { useEffect, useState } from 'react'
import { X, Sun, Camera, Phone } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { waLink } from '../utils/whatsapp'
import { site } from '../config/site'

const quickReplies = [
  { label: 'Solar Quote', icon: Sun, msg: "Hi Bee Associates, I'd like a quote for a Solar Panel installation." },
  { label: 'CCTV Quote', icon: Camera, msg: "Hi Bee Associates, I'd like a quote for a CCTV camera installation." },
  { label: 'Talk to us', icon: Phone, msg: "Hi Bee Associates, I'd like to know more about your services." },
]

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false)
  const [showPulse, setShowPulse] = useState(true)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1800)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!visible) return null

  const toggle = () => {
    setOpen((v) => {
      const next = !v
      if (next) setShowPulse(false)
      return next
    })
  }

  return (
    <div className="fixed bottom-[88px] md:bottom-6 right-4 md:right-6 z-50 flex flex-col items-end gap-3">
      {/* Popup */}
      {open && (
        <div
          className="w-[300px] sm:w-[340px] bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-[var(--shadow-lg)] overflow-hidden animate-[fadeSlideUp_0.25s_ease-out]"
          role="dialog"
          aria-label="WhatsApp quick chat"
        >
          <div className="bg-[#075E54] text-white px-4 py-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/15 flex items-center justify-center font-heading font-bold text-[#F5B301]">
              B
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm">{site.name}</p>
              <p className="text-white/75 text-xs">Usually replies quickly</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat popup" className="ml-auto h-8 w-8 inline-flex items-center justify-center rounded-full hover:bg-white/10">
              <X size={18} />
            </button>
          </div>
          <div className="p-4 bg-[#ECE5DD]">
            <div className="bg-white rounded-xl rounded-tl-sm px-4 py-3 text-sm text-[#303030] shadow-sm max-w-[90%]">
              <p className="font-semibold text-[#075E54] text-xs mb-1">{site.name}</p>
              Hi! 👋 How can we help you with <strong>Solar</strong> or <strong>CCTV</strong> today?
              <span className="block text-[10px] text-gray-400 mt-1 text-right">just now</span>
            </div>
          </div>
          <div className="p-3 space-y-2 bg-[var(--surface)]">
            {quickReplies.map((q) => {
              const Icon = q.icon
              return (
                <a
                  key={q.label}
                  href={waLink(q.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border border-[var(--line)] hover:border-[#25D366] hover:bg-[#25D366]/5 text-sm font-semibold text-[var(--ink)] transition-all"
                >
                  <Icon size={16} className="text-[#D99500]" />
                  {q.label}
                </a>
              )
            })}
          </div>
        </div>
      )}

      <button
        onClick={toggle}
        aria-label={open ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        aria-expanded={open}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:scale-105 hover:shadow-[0_10px_30px_rgba(37,211,102,0.55)] transition-all"
      >
        {showPulse && !open && (
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" aria-hidden="true" />
        )}
        {open ? <X size={26} /> : <WhatsAppIcon size={28} />}
      </button>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(12px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  )
}
