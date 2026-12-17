import { useMemo, useState } from 'react'
import { Calculator, IndianRupee, Leaf, Clock, Zap, ArrowRight, Info } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { calculateSolarSavings, formatINR, SOLAR_ASSUMPTIONS } from '../utils/calculator'
import { waLink } from '../utils/whatsapp'

export default function SolarCalculator() {
  const [bill, setBill] = useState(3000)
  const result = useMemo(() => calculateSolarSavings(bill), [bill])

  const quoteMsg = `Hi Bee Associates, I'd like a solar quote.
My monthly electricity bill is around ${formatINR(bill)}.
Calculator estimate: ${result.systemKw} kW system, ~${formatINR(result.monthlySavings)}/month savings.
Please arrange a free site visit for an exact quote.`

  return (
    <section id="solar-calculator" className="section-pad" aria-labelledby="calc-heading">
      <div className="container-wrap">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <SectionHeading
              label="Savings Calculator"
              title="See how much you"
              accent="can save"
              description="Get a quick estimate of the right solar system size for your home and how much you could save. It's simple and transparent."
            />
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-6 sm:p-8 shadow-[var(--shadow)]">
              <label htmlFor="bill-input" className="field-label text-base">
                Your average monthly electricity bill
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)] font-semibold">₹</span>
                <input
                  id="bill-input"
                  type="number"
                  min="0"
                  step="100"
                  value={bill}
                  onChange={(e) => setBill(e.target.value)}
                  className="field-input pl-10 text-lg font-semibold"
                  placeholder="e.g. 3000"
                  inputMode="numeric"
                />
              </div>
              <input
                type="range"
                min="500"
                max="20000"
                step="100"
                value={Math.min(20000, Math.max(500, Number(bill) || 500))}
                onChange={(e) => setBill(Number(e.target.value))}
                className="w-full mt-5 accent-[#F5B301] cursor-pointer"
                aria-label="Adjust bill amount"
              />
              <div className="flex justify-between text-xs text-[var(--muted)] mt-1">
                <span>₹500</span><span>₹20,000</span>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200/60 flex gap-3">
                <Info size={18} className="text-[#D99500] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[#7A5A00] leading-relaxed">
                  <strong>Estimates only.</strong> Actual size and savings depend on your roof, usage, and site conditions. Final quote after a free site visit.
                </p>
              </div>

              <details className="mt-4 text-sm text-[var(--muted)]">
                <summary className="cursor-pointer font-medium hover:text-[var(--ink)]">How we calculate this</summary>
                <ul className="mt-3 space-y-1.5 pl-4 list-disc leading-relaxed">
                  <li>Tariff assumed: ₹{SOLAR_ASSUMPTIONS.tariffPerUnit}/unit (blended)</li>
                  <li>Generation: ~{SOLAR_ASSUMPTIONS.unitsPerKwPerMonth} units/month per 1 kW in Kerala</li>
                  <li>Benchmark cost: {formatINR(SOLAR_ASSUMPTIONS.costPerKw)}/kW (indicative, on-grid)</li>
                  <li>CO₂ factor: {SOLAR_ASSUMPTIONS.co2KgPerUnit} kg per unit (India grid avg)</li>
                </ul>
              </details>
            </div>
          </div>

          <div>
            <div className="bg-gradient-to-br from-[#0F172A] to-[#1A2D45] rounded-3xl p-6 sm:p-8 text-white shadow-[var(--shadow-lg)] border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5B301]/20 text-[#F5B301]">
                  <Calculator size={22} />
                </span>
                <div>
                  <p className="font-heading font-bold text-lg">Your Estimate</p>
                  <p className="text-white/60 text-sm">Based on {formatINR(Number(bill) || 0)}/month bill</p>
                </div>
              </div>

              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4">
                <ResultCard icon={Zap} label="Suggested System" value={`${result.systemKw} kW`} />
                <ResultCard icon={IndianRupee} label="Monthly Savings" value={formatINR(result.monthlySavings)} />
                <ResultCard icon={Clock} label="Payback Period" value={`${result.paybackYears} yrs`} highlight />
                <ResultCard icon={Leaf} label="CO₂ Saved / Year" value={`${result.co2KgPerYear.toLocaleString('en-IN')} kg`} />
              </div>

              <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white/70">Estimated generation</span>
                  <span className="font-semibold text-white">{result.monthlyUnits.toLocaleString('en-IN')} units/month</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/70">Estimated annual savings</span>
                  <span className="font-semibold text-[#F5B301]">{formatINR(result.annualSavings)}</span>
                </div>
              </div>

              <a
                href={waLink(quoteMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full justify-center mt-6 text-base py-4"
              >
                Get Exact Quote on WhatsApp <ArrowRight size={18} />
              </a>
              <p className="text-center text-white/45 text-xs mt-4">
                We’ll confirm the right system size with a free site visit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ResultCard({ icon: Icon, label, value, highlight }) {
  return (
    <div className={`rounded-2xl p-4 sm:p-5 border ${highlight ? 'bg-[#F5B301]/10 border-[#F5B301]/30' : 'bg-white/5 border-white/10'}`}>
      <Icon size={20} className={highlight ? 'text-[#F5B301] mb-3' : 'text-white/60 mb-3'} />
      <p className={`font-heading text-2xl sm:text-3xl font-extrabold ${highlight ? 'text-[#F5B301]' : 'text-white'}`}>{value}</p>
      <p className="text-white/60 text-sm mt-1">{label}</p>
    </div>
  )
}
