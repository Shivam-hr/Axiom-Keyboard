import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const specs = [
  { label: 'Layout', value: '87-Key TKL' },
  { label: 'Switch Type', value: 'Hot-Swap · Kailh MX Compat.' },
  { label: 'Included Switch', value: 'Gateron Yellow (Linear)' },
  { label: 'Actuation Force', value: '35g ± 5g' },
  { label: 'Polling Rate', value: '125 / 250 / 500 / 1000 / 8000 Hz' },
  { label: 'Response Time', value: '0.125ms' },
  { label: 'Connectivity', value: '2.4GHz / BT 5.2 / USB-C' },
  { label: 'Battery', value: '8000mAh · ~200hr (BT)' },
  { label: 'Lighting', value: 'Per-Key RGB · 16.8M Colors' },
  { label: 'Effects', value: '12 Presets + Custom' },
  { label: 'Frame', value: 'CNC 6063 Aluminum Alloy' },
  { label: 'Weight', value: '1.54 kg (bare)' },
  { label: 'Dimensions', value: '360 × 135 × 40 mm' },
  { label: 'USB Cable', value: 'Braided USB-C · 1.8m' },
  { label: 'Macro Layers', value: '8 Profiles · On-Board Memory' },
  { label: 'Compatibility', value: 'Windows / macOS / Linux' },
  { label: 'Warranty', value: '2 Years Global' },
  { label: 'Color Options', value: 'Void Black · Arctic White · Gunmetal' },
]

export default function Specs() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const tableRef = useRef()
  const badgeRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 85%' }
        }
      )

      gsap.fromTo(tableRef.current.children,
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.4, stagger: 0.04, ease: 'power2.out',
          scrollTrigger: { trigger: tableRef.current, start: 'top 80%' }
        }
      )

      gsap.fromTo(badgeRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: badgeRef.current, start: 'top 85%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const half = Math.ceil(specs.length / 2)
  const col1 = specs.slice(0, half)
  const col2 = specs.slice(half)

  return (
    <section id="specs" ref={sectionRef} className="py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #08081a 50%, #050508 100%)' }}>

      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(123,92,240,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

          {/* Left: heading + badge */}
          <div className="lg:col-span-2">
            <div ref={headingRef} style={{ opacity: 0 }}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-8 h-px bg-[#7B5CF0]" />
                <span className="font-mono text-xs text-[#7B5CF0] tracking-widest uppercase">Technical Data</span>
              </div>
              <h2 className="font-heading text-white leading-none mb-6"
                style={{ fontSize: 'clamp(2.5rem, 4vw, 4.5rem)' }}>
                FULL<br />
                <span style={{
                  background: 'linear-gradient(135deg, #7B5CF0, #00F5D4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>SPEC</span><br />
                SHEET
              </h2>
              <p className="font-body text-white/40 text-base leading-relaxed">
                Every component chosen with purpose. Every number earned, not marketed.
              </p>
            </div>

            {/* Badge */}
            <div ref={badgeRef} className="mt-10 glass p-6 inline-block" style={{ opacity: 0 }}>
              <div className="font-mono text-xs text-[#00F5D4] tracking-widest mb-1 uppercase">Starting At</div>
              <div className="font-heading text-5xl text-white">$289</div>
              <div className="font-mono text-xs text-white/30 mt-1 line-through">$349</div>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#00F5D4] animate-pulse" />
                <span className="font-mono text-xs text-[#00F5D4] tracking-widest">IN STOCK · SHIPS IN 3 DAYS</span>
              </div>
            </div>
          </div>

          {/* Right: spec table */}
          <div className="lg:col-span-3">
            <div ref={tableRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
              {/* Col 1 */}
              <div>
                {col1.map(({ label, value }) => (
                  <div key={label} className="spec-row">
                    <span className="spec-label">{label}</span>
                    <span className="spec-value">{value}</span>
                  </div>
                ))}
              </div>
              {/* Col 2 */}
              <div>
                {col2.map(({ label, value }) => (
                  <div key={label} className="spec-row">
                    <span className="spec-label">{label}</span>
                    <span className="spec-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
