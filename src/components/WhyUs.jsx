import { BadgeCheck, Wrench, Headphones, ReceiptText, Zap, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { whyUs } from '../data/content'

const iconMap = { BadgeCheck, Wrench, Headphones, ReceiptText, Zap, MapPin }

export default function WhyUs() {
  return (
    <section id="why-us" className="section-pad" aria-labelledby="why-heading">
      <div className="container-wrap">
        <SectionHeading
          label="Why Choose Us"
          title="A local team you"
          accent="can trust"
          description="We're based in Cherukunnu and we care about doing the job right — from the first call to long after installation."
          center
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((item) => {
            const Icon = iconMap[item.icon] || BadgeCheck
            return (
              <div key={item.title} className="group relative bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-7 hover:-translate-y-1 transition-all duration-300 hover:shadow-[var(--shadow-lg)] hover:border-[#F5B301]/35">
                <div className="absolute top-5 right-5 text-[#F5B301]/10 font-heading font-extrabold text-5xl leading-none select-none group-hover:text-[#F5B301]/20 transition-colors">
                  ⬡
                </div>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5B301]/12 text-[#D99500] mb-5">
                  <Icon size={26} />
                </div>
                <h3 className="font-heading text-lg font-bold text-[var(--ink)] mb-2">{item.title}</h3>
                <p className="text-[var(--muted)] leading-relaxed text-[15px]">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
