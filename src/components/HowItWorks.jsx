import { MessageCircle, MapPinned, Settings, HeartHandshake } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { steps } from '../data/content'

const iconMap = { MessageCircle, MapPinned, Settings, HeartHandshake }

export default function HowItWorks() {
  return (
    <section className="section-pad bg-[#0F172A] text-white overflow-hidden" aria-labelledby="how-heading">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="container-wrap relative">
        <SectionHeading
          label="How It Works"
          title="From enquiry to"
          accent="peace of mind"
          description="Getting started is easy. We handle the details so you can enjoy the benefits."
          center
          light
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative">
          {/* connector line */}
          <div className="hidden lg:block absolute top-[52px] left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-[#F5B301]/50 to-transparent" aria-hidden="true" />
          {steps.map((s, i) => {
            const Icon = iconMap[s.icon] || MessageCircle
            return (
              <div key={s.num} className="relative text-center px-4">
                <div className="inline-flex relative mb-6">
                  <span className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-[#F5B301] text-[#1a1400] shadow-[0_8px_24px_rgba(245,179,1,0.35)]">
                    <Icon size={30} />
                  </span>
                  <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#0F172A] border-2 border-[#F5B301] text-[#F5B301] text-[11px] font-extrabold">
                    {i + 1}
                  </span>
                </div>
                <p className="text-[#F5B301] font-bold text-sm tracking-widest mb-2">{s.num}</p>
                <h3 className="font-heading text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-white/65 leading-relaxed text-[15px] max-w-[260px] mx-auto">{s.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
