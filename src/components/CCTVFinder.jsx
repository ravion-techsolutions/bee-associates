import { useState } from 'react'
import { Camera, Home, Store, Building2, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { waLink } from '../utils/whatsapp'

const propertyTypes = [
  { id: 'Home', icon: Home, desc: 'House, villa, or flat' },
  { id: 'Shop', icon: Store, desc: 'Retail store or showroom' },
  { id: 'Office', icon: Building2, desc: 'Office or workspace' },
]
const cameraCounts = ['2 Cameras', '4 Cameras', '8 Cameras', '8+ Cameras']
const locations = ['Indoor', 'Outdoor', 'Both Indoor & Outdoor']

function getRecommendation(property, count, location) {
  const n = parseInt(count)
  const base = n <= 2 ? 'a compact 4-channel DVR/NVR kit' : n <= 4 ? 'a 4/8-channel DVR/NVR system' : 'an 8/16-channel NVR system';
  const cam = location === 'Outdoor' ? 'weatherproof outdoor cameras with night vision'
    : location === 'Indoor' ? 'indoor dome/bullet cameras with clear audio option'
    : 'a mix of indoor and weatherproof outdoor cameras';
  const quality = property === 'Shop' || property === 'Office' ? 'HD/4K IP cameras for clear detail' : 'HD cameras with mobile viewing';
  return { title: `Recommended for your ${property.toLowerCase()}`, points: [quality, cam, base, 'Mobile app live view & playback setup', 'Professional installation & configuration'] };
}

export default function CCTVFinder() {
  const [step, setStep] = useState(0)
  const [property, setProperty] = useState('')
  const [count, setCount] = useState('')
  const [location, setLocation] = useState('')

  const reset = () => { setStep(0); setProperty(''); setCount(''); setLocation('') }
  const rec = property && count && location ? getRecommendation(property, count, location) : null

  const msg = rec
    ? `Hi Bee Associates, I'd like a CCTV quote.\nProperty: ${property}\nCameras needed: ${count}\nLocation: ${location}\nPlease recommend the best package and share a quote.`
    : ''

  return (
    <section className="section-pad" aria-labelledby="cctv-finder-heading">
      <div className="container-wrap">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <SectionHeading
              label="Package Finder"
              title="Find the right"
              accent="CCTV setup"
              description="Answer three quick questions and we’ll suggest a setup that fits your place. No guesswork, no fake prices — just the right recommendation."
            />
            <div className="hidden lg:block bg-[var(--bg-alt)] border border-[var(--line)] rounded-2xl p-6 honeycomb-bg">
              <p className="font-heading font-bold text-[var(--ink)] mb-3">What you get with every installation</p>
              <ul className="space-y-3">
                {['Site assessment and camera placement plan', 'Genuine branded cameras and recorder', 'Neat wiring and mobile app setup', 'Handover demo and after-sales support'].map((t) => (
                  <li key={t} className="flex gap-3 text-[var(--muted)]">
                    <CheckCircle2 size={18} className="text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-3xl p-6 sm:p-8 shadow-[var(--shadow)]">
            {/* progress */}
            <div className="flex items-center gap-2 mb-8">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex-1 h-1.5 rounded-full bg-[var(--bg-alt)] overflow-hidden">
                  <div className={`h-full rounded-full bg-[#F5B301] transition-all duration-300 ${step >= i ? 'w-full' : 'w-0'}`} />
                </div>
              ))}
              <span className="text-xs font-semibold text-[var(--muted)] ml-2">Step {Math.min(step + 1, 3)}/3</span>
            </div>

            {step === 0 && (
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[var(--ink)] mb-1">What kind of property is it?</h3>
                <p className="text-sm text-[var(--muted)] mb-5">Choose the place you want to secure.</p>
                <div className="grid gap-3">
                  {propertyTypes.map((p) => {
                    const Icon = p.icon
                    const active = property === p.id
                    return (
                      <button
                        key={p.id}
                        onClick={() => setProperty(p.id)}
                        className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${active ? 'border-[#F5B301] bg-amber-50' : 'border-[var(--line)] hover:border-[#F5B301]/50'}`}
                      >
                        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${active ? 'bg-[#F5B301] text-[#1a1400]' : 'bg-[var(--bg-alt)] text-[var(--muted)]'}`}>
                          <Icon size={22} />
                        </span>
                        <span>
                          <span className="block font-semibold text-[var(--ink)]">{p.id}</span>
                          <span className="block text-sm text-[var(--muted)]">{p.desc}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
                <button disabled={!property} onClick={() => setStep(1)} className="btn btn-primary w-full justify-center mt-6 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none">
                  Next <ArrowRight size={18} />
                </button>
              </div>
            )}

            {step === 1 && (
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[var(--ink)] mb-1">How many cameras do you need?</h3>
                <p className="text-sm text-[var(--muted)] mb-5">A rough idea is enough — we'll confirm on the site visit.</p>
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
                  {cameraCounts.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCount(c)}
                      className={`p-4 rounded-xl border font-semibold text-center transition-all ${count === c ? 'border-[#F5B301] bg-amber-50 text-[#A16207]' : 'border-[var(--line)] text-[var(--ink)] hover:border-[#F5B301]/50'}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(0)} className="btn btn-outline"><ArrowLeft size={18} /> Back</button>
                  <button disabled={!count} onClick={() => setStep(2)} className="btn btn-primary flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none">
                    Next <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[var(--ink)] mb-1">Where will cameras be placed?</h3>
                <p className="text-sm text-[var(--muted)] mb-5">This helps us pick the right camera type.</p>
                <div className="grid gap-3">
                  {locations.map((l) => (
                    <button
                      key={l}
                      onClick={() => setLocation(l)}
                      className={`p-4 rounded-xl border font-semibold text-left transition-all ${location === l ? 'border-[#F5B301] bg-amber-50 text-[#A16207]' : 'border-[var(--line)] text-[var(--ink)] hover:border-[#F5B301]/50'}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)} className="btn btn-outline"><ArrowLeft size={18} /> Back</button>
                  <button disabled={!location} onClick={() => setStep(3)} className="btn btn-primary flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none">
                    See Recommendation <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && rec && (
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 text-teal-700 text-sm font-semibold mb-4">
                  <Camera size={16} /> Your Recommendation
                </div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[var(--ink)] mb-1">{rec.title}</h3>
                <p className="text-sm text-[var(--muted)] mb-5">{property} &bull; {count} &bull; {location}</p>
                <ul className="space-y-3 mb-6">
                  {rec.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[var(--muted)]">
                      <CheckCircle2 size={18} className="text-[#D99500] flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="p-4 rounded-xl bg-[var(--bg-alt)] border border-[var(--line)] mb-6">
                  <p className="text-sm text-[var(--muted)]">
                    <span className="font-semibold text-[var(--ink)]">Pricing:</span> Get a custom quote based on your site and brand preference. No hidden charges.
                  </p>
                </div>
                <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full justify-center">
                  Get a Quote on WhatsApp <ArrowRight size={18} />
                </a>
                <button onClick={reset} className="w-full mt-3 py-2 text-sm font-semibold text-[var(--muted)] hover:text-[var(--ink)] transition-colors">
                  Start over
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
