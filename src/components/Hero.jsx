import { ArrowRight, Phone, ShieldCheck, Sun, Zap, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../config/site'
import { waLink } from '../utils/whatsapp'

const badges = [
  { icon: ShieldCheck, text: 'Genuine Products' },
  { icon: Sun, text: 'Free Site Visit' },
  { icon: Zap, text: 'Local Support' },
]

export default function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay = 0) => reduce ? {} : {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }

  return (
    <section id="home" className="relative overflow-hidden bg-white pt-[88px]">
      {/* Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFDF3_42%,#F3F8FF_100%)]" />
        <div className="absolute -top-20 -right-24 h-[420px] w-[420px] rounded-full bg-[#F5B301]/20 blur-[100px]" />
        <div className="absolute top-40 -left-24 h-[340px] w-[340px] rounded-full bg-[#60A5FA]/15 blur-[100px]" />
        <div className="absolute bottom-10 right-[20%] h-[260px] w-[260px] rounded-full bg-[#FDE68A]/40 blur-[90px]" />
        {/* honeycomb pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.55]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hexHero" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(1.1)">
              <path d="M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100" fill="none" stroke="#F5B301" strokeWidth="0.7" strokeOpacity="0.18"/>
              <path d="M28 0L28 34L0 50L0 84L28 100L56 84L56 50L28 34" fill="none" stroke="#60A5FA" strokeWidth="0.6" strokeOpacity="0.10"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexHero)" />
        </svg>
        {/* decorative sun rays */}
        <div className="absolute top-24 right-[8%] h-[420px] w-[420px] hidden md:block">
          <div className="absolute inset-0 rounded-full border border-[#F5B301]/20" />
          <div className="absolute inset-[15%] rounded-full border border-[#60A5FA]/15" />
          <div className="absolute inset-[30%] rounded-full border border-[#F5B301]/20" />
          <div className="absolute inset-[42%] rounded-full bg-[#FDE68A]/60 blur-sm" />
        </div>
        {!reduce && (
          <>
            <motion.div className="absolute top-[20%] left-[6%] text-[#F5B301]/25 hidden lg:block" animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
              <Hex size={64} />
            </motion.div>
            <motion.div className="absolute bottom-[18%] left-[44%] text-[#60A5FA]/20 hidden lg:block" animate={{ y: [0, 10, 0], rotate: [0, -10, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}>
              <Hex size={44} />
            </motion.div>
          </>
        )}
      </div>

      <div className="container-wrap relative z-10 py-10 sm:py-14 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-10 items-center">
          <div className="max-w-xl">
            <motion.div {...fade(0)} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#BFDBFE] text-[#1E4F8F] text-[13px] font-semibold mb-6 shadow-sm">
              <MapPin size={14} className="text-[#D99500]" />
              <span>Serving Cherukunnu, Kannur &amp; nearby areas</span>
            </motion.div>

            <motion.h1 {...fade(0.1)} className="font-heading text-[32px] leading-[1.12] sm:text-4xl lg:text-[46px] font-extrabold text-[#0F172A] tracking-tight text-balance">
              Power Your Home.{' '}
              <span className="text-[#C98700]">Protect What Matters.</span>
            </motion.h1>

            <motion.p {...fade(0.2)} className="mt-5 text-[15px] sm:text-[17px] text-[var(--muted)] leading-7 max-w-[560px]">
              Trusted <span className="text-[var(--ink)] font-semibold">solar panel</span> and <span className="text-[var(--ink)] font-semibold">CCTV camera</span> supply &amp; installation in Cherukunnu, Kannur. Genuine products, neat installation, and support you can count on.
            </motion.p>

            <motion.div {...fade(0.3)} className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <a
                href={waLink("Hi Bee Associates, I'd like to get a free quote for Solar / CCTV. Please share the details.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary text-[15px] px-7 py-3.5 w-full sm:w-auto"
              >
                Get Free Quote <ArrowRight size={18} />
              </a>
              <a href={`tel:${site.phoneIntl}`} className="btn btn-outline text-[15px] px-7 py-3.5 w-full sm:w-auto bg-white/70">
                <Phone size={18} className="text-[#1D6FD6]" /> Call {site.phoneDisplay}
              </a>
            </motion.div>

            <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
              {badges.map((b) => (
                <div key={b.text} className="flex items-center gap-2.5 text-[13px] sm:text-sm text-[var(--muted)]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF6D6] text-[#C98700] border border-[#F5D77A]">
                    <b.icon size={15} />
                  </span>
                  <span className="font-medium">{b.text}</span>
                </div>
              ))}
            </motion.div>


          </div>

          {/* Hero video */}
          <motion.div
            {...(reduce ? {} : { initial: { opacity: 0, scale: 0.96, y: 20 }, animate: { opacity: 1, scale: 1, y: 0 }, transition: { duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] } })}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-[#FDE68A]/40 via-white/30 to-[#BFDBFE]/40 rounded-[32px] blur-2xl" aria-hidden="true" />
            <div className="relative bg-white/80 border border-[#E6EDF7] rounded-[28px] p-3 sm:p-4 backdrop-blur-sm shadow-[0_20px_50px_rgba(37,99,235,0.10)]">
              <div className="relative w-full aspect-video rounded-[20px] overflow-hidden bg-black">
                <video
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Bee Associates solar and CCTV work"
                >
                  <source src="/videos/hero.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* bottom wave/divider */}
      <div className="relative -mt-2 text-[var(--bg)]" aria-hidden="true">
        <svg viewBox="0 0 1440 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block" preserveAspectRatio="none">
          <path d="M0 90L0 40C120 20 240 0 360 8C480 16 600 52 720 58C840 64 960 40 1080 28C1200 16 1320 16 1440 24L1440 90H0Z" fill="currentColor"/>
        </svg>
      </div>
    </section>
  )
}

function Hex({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M32 3L56 17V47L32 61L8 47V17L32 3Z" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

