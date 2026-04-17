import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="8" width="28" height="16" rx="2" stroke="#00F5D4" strokeWidth="1.5"/>
        <circle cx="16" cy="16" r="4" stroke="#00F5D4" strokeWidth="1.5"/>
        <path d="M16 8V5M16 27V24M8 16H5M27 16H24" stroke="#00F5D4" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    tag: 'SWITCH TECH',
    title: 'Hot-Swap Sockets',
    desc: 'No soldering. Ever. Swap between linear, tactile, or clicky switches in seconds. Kailh MX-compatible. 100M actuation cycles.',
    stat: '100M+',
    statLabel: 'Actuation Cycles',
    accent: '#00F5D4',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 3L19.09 9.26L26 10.27L21 15.14L22.18 22.02L16 18.77L9.82 22.02L11 15.14L6 10.27L12.91 9.26L16 3Z" stroke="#FF2D78" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="16" cy="16" r="3" fill="#FF2D78" opacity="0.3"/>
      </svg>
    ),
    tag: 'ILLUMINATION',
    title: 'Per-Key RGB Matrix',
    desc: '16.8 million colors. Individual key addressability. 12 preset effects or build your own via AXIOM Studio software.',
    stat: '16.8M',
    statLabel: 'Colors',
    accent: '#FF2D78',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="12" width="26" height="12" rx="1.5" stroke="#7B5CF0" strokeWidth="1.5"/>
        <path d="M8 12V8a8 8 0 0116 0v4" stroke="#7B5CF0" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 18h8M16 15v6" stroke="#7B5CF0" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    tag: 'BUILD QUALITY',
    title: 'CNC Aluminum Frame',
    desc: 'Aircraft-grade 6063 aluminum top plate. 1.5kg dead weight for zero flex. Brass weight insert. The last keyboard you\'ll ever need.',
    stat: '6063',
    statLabel: 'Al Alloy Grade',
    accent: '#7B5CF0',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 2C8.27 2 2 8.27 2 16s6.27 14 14 14 14-6.27 14-14S23.73 2 16 2z" stroke="#00F5D4" strokeWidth="1.5"/>
        <path d="M16 8v8l4 4" stroke="#00F5D4" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    tag: 'PERFORMANCE',
    title: '8000Hz Polling',
    desc: '0.125ms report rate. 8x faster than standard 1000Hz keyboards. Feel the difference in every competitive match.',
    stat: '0.125ms',
    statLabel: 'Report Rate',
    accent: '#00F5D4',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 20L16 8l12 12" stroke="#FF2D78" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 8v16M8 28h16" stroke="#FF2D78" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    tag: 'CONNECTIVITY',
    title: 'Triple Mode Wireless',
    desc: '2.4GHz ultra-low latency, Bluetooth 5.2, or USB-C wired. 8000mAh battery. 200 hours on a single charge.',
    stat: '200hr',
    statLabel: 'Battery Life',
    accent: '#FF2D78',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="10" height="10" rx="1" stroke="#7B5CF0" strokeWidth="1.5"/>
        <rect x="18" y="4" width="10" height="10" rx="1" stroke="#7B5CF0" strokeWidth="1.5"/>
        <rect x="4" y="18" width="10" height="10" rx="1" stroke="#7B5CF0" strokeWidth="1.5"/>
        <rect x="18" y="18" width="10" height="10" rx="1" stroke="#7B5CF0" strokeWidth="1.5" strokeDasharray="2 2"/>
      </svg>
    ),
    tag: 'CUSTOMIZATION',
    title: 'Full Macro Engine',
    desc: 'Every key is reprogrammable. Up to 8 profile layers. On-board memory stores settings without software.',
    stat: '8',
    statLabel: 'Profile Layers',
    accent: '#7B5CF0',
  },
]

export default function Features() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const cardsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(headingRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
        }
      }
    )

    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 80, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardsRef.current[0],
          start: 'top 85%',
        }
      }
    )
  }, [])

  return (
    <section id="features" ref={sectionRef} className="py-32 relative">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div ref={headingRef} className="mb-20" style={{ opacity: 0 }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#00F5D4]" />
            <span className="font-mono text-xs text-[#00F5D4] tracking-widest uppercase">Core Features</span>
          </div>
          <h2 className="font-heading text-white leading-none"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}>
            BUILT DIFFERENT.<br />
            <span style={{
              background: 'linear-gradient(90deg, #FF2D78, #7B5CF0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>BUILT DOMINANT.</span>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="glass feature-card p-8 group relative overflow-hidden"
              style={{ opacity: 0 }}
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${f.accent}10 0%, transparent 60%)` }} />

              {/* Top line accent */}
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${f.accent}, transparent)` }} />

              <div className="mb-5">{f.icon}</div>

              <div className="chip mb-3" style={{ borderColor: `${f.accent}40`, color: f.accent }}>
                {f.tag}
              </div>

              <h3 className="font-heading text-white text-2xl tracking-wide mb-3">{f.title}</h3>
              <p className="font-body text-white/45 text-base leading-relaxed mb-6">{f.desc}</p>

              <div className="pt-4 border-t border-white/5 flex items-end gap-2">
                <span className="font-heading text-3xl" style={{ color: f.accent }}>{f.stat}</span>
                <span className="font-mono text-xs text-white/25 uppercase tracking-widest pb-1">{f.statLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
