import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, Navigation } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import SectionHeading from './SectionHeading'
import { site } from '../config/site'
import { waLink, buildQuoteMessage } from '../utils/whatsapp'

const initial = { name: '', phone: '', service: 'Solar Panel', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: '' }))
  }

  const validate = () => {
    const er = {}
    if (!form.name.trim()) er.name = 'Please enter your name.'
    const phone = form.phone.trim()
    if (!phone) er.phone = 'Please enter your phone number.'
    else if (!/^[0-9+\-\s]{8,15}$/.test(phone)) er.phone = 'Please enter a valid phone number.'
    if (!form.message.trim()) er.message = 'Please enter a short message.'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const msg = buildQuoteMessage(form)
    const url = waLink(msg)
    setStatus('opening')
    window.open(url, '_blank', 'noopener,noreferrer')
    setTimeout(() => {
      setStatus('done')
      // keep values in case popup blocked; user can retry
    }, 400)
  }

  return (
    <section id="contact" className="section-pad bg-[var(--bg-alt)] honeycomb-bg" aria-labelledby="contact-heading">
      <div className="container-wrap">
        <SectionHeading
          label="Contact Us"
          title="Let's get your"
          accent="project started"
          description="Call, WhatsApp, or send a message. We'll get back to you quickly and arrange a free site visit."
          center
        />

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 sm:p-7 shadow-[var(--shadow)]">
              <h3 className="font-heading font-bold text-lg text-[var(--ink)] mb-5">Get in touch</h3>
              <div className="space-y-5">
                <InfoRow icon={MapPin} label="Address">
                  <p className="text-[var(--muted)] text-[15px] leading-relaxed">
                    {site.address.line1},<br />
                    {site.address.line2},<br />
                    {site.address.city} - {site.address.pincode}, {site.address.state}
                  </p>
                </InfoRow>
                <InfoRow icon={Phone} label="Phone / WhatsApp">
                  <a href={`tel:${site.phoneIntl}`} className="text-[#D99500] font-semibold hover:underline">
                    {site.phoneDisplay}
                  </a>
                </InfoRow>
                <InfoRow icon={Mail} label="Email">
                  <a href={`mailto:${site.email}`} className="text-[var(--muted)] hover:text-[#D99500] break-all">
                    {site.email}
                  </a>
                </InfoRow>
                <InfoRow icon={Clock} label="Working Hours">
                  <p className="text-[var(--muted)] text-[15px]">{site.hours.display}</p>
                  <p className="text-[var(--muted)] text-sm mt-0.5">{site.hours.note}</p>
                </InfoRow>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a href={`tel:${site.phoneIntl}`} className="btn btn-outline flex-1 justify-center">
                  <Phone size={18} /> Call Now
                </a>
                <a
                  href={waLink("Hi Bee Associates, I'd like to know more about your Solar / CCTV services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary flex-1 justify-center"
                >
                  <WhatsAppIcon size={18} /> WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-7">
              <p className="font-heading font-bold text-lg mb-2">Service Area</p>
              <p className="text-white/70 text-[15px] leading-relaxed">
                Based in Cherukunnu, we serve customers across Kannur and nearby areas including Kannapuram, Payyannur, Taliparamba, and surrounding locations.
              </p>
              <a
                href={site.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-5 text-[#F5B301] font-semibold hover:gap-3 transition-all"
              >
                <Navigation size={18} /> Get Directions
              </a>
            </div>
          </div>

          {/* Form + map */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 sm:p-8 shadow-[var(--shadow)]">
              <h3 className="font-heading font-bold text-lg text-[var(--ink)] mb-1">Send an enquiry</h3>
              <p className="text-sm text-[var(--muted)] mb-6">This will open WhatsApp with your message ready to send.</p>

              <form onSubmit={onSubmit} noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="field-label">Full Name <span className="text-red-500">*</span></label>
                    <input id="name" name="name" type="text" className="field-input" placeholder="Your name" value={form.name} onChange={onChange} autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
                    <p id="name-err" className="field-error" role="status">{errors.name}</p>
                  </div>
                  <div>
                    <label htmlFor="phone" className="field-label">Phone Number <span className="text-red-500">*</span></label>
                    <input id="phone" name="phone" type="tel" className="field-input" placeholder="Your phone number" value={form.phone} onChange={onChange} autoComplete="tel" inputMode="tel" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} />
                    <p id="phone-err" className="field-error" role="status">{errors.phone}</p>
                  </div>
                </div>
                <div className="mt-1">
                  <label htmlFor="service" className="field-label">Service Needed</label>
                  <select id="service" name="service" className="field-input" value={form.service} onChange={onChange}>
                    <option>Solar Panel</option>
                    <option>CCTV Camera</option>
                    <option>Both Solar & CCTV</option>
                    <option>Maintenance / Service</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="mt-5">
                  <label htmlFor="message" className="field-label">Message <span className="text-red-500">*</span></label>
                  <textarea id="message" name="message" rows="4" className="field-input resize-y min-h-[120px]" placeholder="Tell us what you need (e.g. solar for home, 4 CCTV cameras for shop...)" value={form.message} onChange={onChange} required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
                  <p id="message-err" className="field-error" role="status">{errors.message}</p>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <button type="submit" className="btn btn-primary w-full sm:w-auto justify-center">
                    <Send size={18} /> Send via WhatsApp
                  </button>
                  <p className="text-xs text-[var(--muted)]">Or email us at <a className="underline hover:text-[var(--ink)]" href={`mailto:${site.email}?subject=${encodeURIComponent('Enquiry - Bee Associates')}`}>{site.email}</a></p>
                </div>
                {status === 'done' && (
                  <p className="mt-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                    WhatsApp should have opened with your message. If it didn’t, please use the WhatsApp button or call us directly.
                  </p>
                )}
              </form>
            </div>

            {/* Map */}
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl overflow-hidden shadow-[var(--shadow)]">
              <div className="p-4 sm:p-5 flex items-center justify-between gap-4 border-b border-[var(--line)]">
                <div>
                  <p className="font-heading font-bold text-[var(--ink)]">Visit Us</p>
                  <p className="text-sm text-[var(--muted)]">Haleemas Shopping Center, Cherukunnu</p>
                </div>
                <a href={site.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline">
                  <Navigation size={16} /> Directions
                </a>
              </div>
              <div className="aspect-[16/9] sm:aspect-[21/9] bg-[var(--bg-alt)]">
                <iframe
                  title="Bee Associates location - Haleemas Shopping Center, Cherukunnu, Kannur"
                  src={site.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block', width: '100%', height: '100%' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5B301]/10 text-[#D99500] flex-shrink-0">
        <Icon size={20} />
      </span>
      <div className="min-w-0">
        <p className="font-semibold text-[var(--ink)] text-sm mb-1">{label}</p>
        {children}
      </div>
    </div>
  )
}
