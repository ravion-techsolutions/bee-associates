import { Home, Building2, Grid3x3, BatteryCharging, FileCheck, Wrench, IndianRupee, Leaf, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { solarServices, solarBenefits } from '../data/content'
import { waLink } from '../utils/whatsapp'

const iconMap = { Home, Building2, Grid3x3, BatteryCharging, FileCheck, Wrench, IndianRupee, Leaf, ShieldCheck, Sparkles }

export default function Solar() {
  return (
    <section id="solar" className="section-pad bg-[var(--bg-alt)] honeycomb-bg" aria-labelledby="solar-heading">
      <div className="container-wrap">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <SectionHeading
              label="Solar Solutions"
              title="Harness the sun."
              accent="Cut your bills."
              description="We supply and install quality solar panel systems for homes and businesses across Kannur. From planning to installation and support — we make going solar simple."
            />
            <div className="space-y-4 mb-8">
              {["Free site assessment and honest recommendations", "Quality panels, inverters, and mounting structures", "Neat installation with safety-first workmanship", "Guidance on net metering & subsidy applications"].map((t) => (
                <div key={t} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-[#D99500] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--muted)]">{t}</span>
                </div>
              ))}
            </div>
            <a
              href={waLink("Hi Bee Associates, I'm interested in a Solar Panel installation. Please share details and arrange a free site visit.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Get Solar Quote
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {solarServices.map((s) => {
              const Icon = iconMap[s.icon] || SunIcon
              return (
                <div key={s.title} className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-5 hover:border-[#F5B301]/40 hover:shadow-md transition-all duration-200">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5B301]/12 text-[#D99500] mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-heading font-bold text-[var(--ink)] mb-1.5">{s.title}</h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{s.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {solarBenefits.map((b) => {
            const Icon = iconMap[b.icon] || Sparkles
            return (
              <div key={b.title} className="flex items-start gap-4 p-5 rounded-2xl bg-[var(--surface)]/70 border border-[var(--line)]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-[#B77900] flex-shrink-0">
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

function SunIcon(props) { return <Sparkles {...props} /> }
