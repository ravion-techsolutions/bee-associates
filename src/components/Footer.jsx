import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import Logo from './Logo'
import { site, navLinks } from '../config/site'

const year = new Date().getFullYear()

export default function Footer() {
  const go = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <footer className="bg-[#0B1220] text-white pt-16 pb-28 md:pb-10 border-t border-white/10">
      <div className="container-wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo size={84} variant="light" className="max-w-[260px]" />
            <p className="mt-5 text-white/65 leading-relaxed text-[15px] max-w-xs">
              Your trusted local partner for solar panel and CCTV camera solutions in Cherukunnu, Kannur.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <Social href={site.social.facebook} label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z"/></svg>
              </Social>
              <Social href={site.social.instagram} label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3Zm11 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/></svg>
              </Social>
              <Social href={site.social.youtube} label="YouTube">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M23 12.3c0-2.3-.2-3.9-.5-5.1a2.8 2.8 0 0 0-2-2c-1.2-.3-3.4-.5-8.5-.5s-7.3.2-8.5.5a2.8 2.8 0 0 0-2 2C1.2 8.4 1 10 1 12.3v.4c0 2.3.2 3.9.5 5.1.3.9 1 1.7 2 2 1.2.3 3.4.5 8.5.5s7.3-.2 8.5-.5a2.8 2.8 0 0 0 2-2c.3-1.2.5-2.8.5-5.1v-.4ZM9.8 15.5v-6l5.8 3-5.8 3Z"/></svg>
              </Social>
              <Social href={site.social.whatsapp} label="WhatsApp"><WhatsAppIcon size={18} /></Social>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); go(l.href) }}
                    className="text-white/65 hover:text-[#F5B301] transition-colors text-[15px]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-white mb-4">Our Services</h3>
            <ul className="space-y-3 text-[15px] text-white/65">
              <li><button onClick={() => go('#solar')} className="hover:text-[#F5B301] transition-colors text-left">Solar Panel Installation</button></li>
              <li><button onClick={() => go('#solar')} className="hover:text-[#F5B301] transition-colors text-left">On-Grid / Off-Grid / Hybrid</button></li>
              <li><button onClick={() => go('#solar')} className="hover:text-[#F5B301] transition-colors text-left">Net Metering Assistance</button></li>
              <li><button onClick={() => go('#cctv')} className="hover:text-[#F5B301] transition-colors text-left">CCTV Camera Installation</button></li>
              <li><button onClick={() => go('#cctv')} className="hover:text-[#F5B301] transition-colors text-left">DVR/NVR & Mobile Viewing</button></li>
              <li><button onClick={() => go('#cctv')} className="hover:text-[#F5B301] transition-colors text-left">AMC & Maintenance</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-white mb-4">Contact</h3>
            <ul className="space-y-4 text-[15px]">
              <li className="flex gap-3 text-white/65">
                <MapPin size={18} className="text-[#F5B301] flex-shrink-0 mt-0.5" />
                <span>{site.address.line1}, {site.address.line2}, {site.address.city} - {site.address.pincode}</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-[#F5B301] flex-shrink-0 mt-0.5" />
                <a href={`tel:${site.phoneIntl}`} className="text-white/65 hover:text-[#F5B301] transition-colors">{site.phoneDisplay}</a>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-[#F5B301] flex-shrink-0 mt-0.5" />
                <a href={`mailto:${site.email}`} className="text-white/65 hover:text-[#F5B301] transition-colors break-all">{site.email}</a>
              </li>
            </ul>
            <p className="mt-5 text-sm text-white/45">{site.hours.display}</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/45 text-sm text-center sm:text-left">
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-white/35 text-xs">Cherukunnu, Kannur, Kerala</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-[#F5B301] transition-colors"
              aria-label="Back to top"
            >
              Back to top <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Social({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/70 hover:bg-[#F5B301] hover:text-[#1a1400] hover:border-[#F5B301] transition-all"
    >
      {children}
    </a>
  )
}
