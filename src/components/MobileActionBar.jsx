import { Phone, Navigation } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { site } from '../config/site'
import { waLink } from '../utils/whatsapp'

export default function MobileActionBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--surface)]/95 backdrop-blur-lg border-t border-[var(--line)] shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-3">
        <a
          href={`tel:${site.phoneIntl}`}
          className="flex flex-col items-center justify-center gap-1 py-3 text-[var(--ink)] active:bg-[var(--bg-alt)]"
        >
          <Phone size={20} className="text-[#D99500]" />
          <span className="text-[11px] font-semibold">Call</span>
        </a>
        <a
          href={waLink("Hi Bee Associates, I'd like to know more about your Solar / CCTV services.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-3 text-[var(--ink)] active:bg-[var(--bg-alt)] border-x border-[var(--line)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white -mt-4 shadow-md border-4 border-[var(--surface)]">
            <WhatsAppIcon size={18} />
          </span>
          <span className="text-[11px] font-semibold -mt-0.5">WhatsApp</span>
        </a>
        <a
          href={site.mapDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-3 text-[var(--ink)] active:bg-[var(--bg-alt)]"
        >
          <Navigation size={20} className="text-[#D99500]" />
          <span className="text-[11px] font-semibold">Directions</span>
        </a>
      </div>
    </div>
  )
}
