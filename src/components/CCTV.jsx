import { House, Store, Factory, Camera, Moon, HardDrive, Eye, Smartphone, ShieldAlert, Film, CheckCircle2 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { cctvServices, cctvBenefits } from '../data/content'
import { waLink } from '../utils/whatsapp'

const iconMap = { House, Store, Factory, Camera, Moon, HardDrive, Eye, Smartphone, ShieldAlert, Film }

export default function CCTV() {
  return (
    <section id="cctv" className="section-pad bg-[var(--bg-alt)]" aria-labelledby="cctv-heading">
      <div className="container-wrap">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="order-2 lg:order-1 grid sm:grid-cols-2 gap-4">
            {cctvServices.map((s) => {
              const Icon = iconMap[s.icon] || Camera
              return (
                <div key={s.title} className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-5 hover:border-teal-400/40 hover:shadow-md transition-all duration-200">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-heading font-bold text-[var(--ink)] mb-1.5">{s.title}</h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{s.desc}</p>
                </div>
              )
            })}
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              label="CCTV Solutions"
              title="Always watching."
              accent="Always secure."
              description="Protect your home, shop, or office with reliable CCTV systems. We supply, install, and set up remote viewing so you can keep an eye on what matters — anytime."
            />
            <div className="space-y-4 mb-8">
              {["HD to 4K cameras with clear day & night vision", "Mobile app setup for live view and playback", "Neat cabling and professional DVR/NVR configuration", "Maintenance and AMC support after installation"].map((t) => (
                <div key={t} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-teal-600 mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--muted)]">{t}</span>
                </div>
              ))}
            </div>
            <a
              href={waLink("Hi Bee Associates, I'm interested in a CCTV camera installation. Please share details and arrange a free site visit.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Get CCTV Quote
            </a>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cctvBenefits.map((b) => {
            const Icon = iconMap[b.icon] || Eye
            return (
              <div key={b.title} className="flex items-start gap-4 p-5 rounded-2xl bg-[var(--surface)]/70 border border-[var(--line)]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 flex-shrink-0">
                  <Icon size={20} />
                </span>
                <div>
                  <p className="font-heading font-bold text-[var(--ink)] text-[15px]">{b.title}</p>
                  <p className="text-sm text-[var(--muted)] mt-1 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
