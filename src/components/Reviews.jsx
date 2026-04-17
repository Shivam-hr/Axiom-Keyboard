import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reviews = [
  {
    name: 'Marcus Chen',
    role: 'Pro Esports Player · Team Void',
    avatar: 'MC',
    stars: 5,
    text: 'I\'ve tried every top keyboard on the market. The AXIOM X1 at 8000Hz polling is on another level — I felt the difference in my aim the first session. The aluminum frame killed every flex I hated.',
    tag: 'Verified Pro',
    accent: '#00F5D4',
    date: 'Dec 2024',
  },
  {
    name: 'Aria Nakamura',
    role: 'Software Engineer · Figma',
    avatar: 'AN',
    stars: 5,
    text: 'As someone who types 10+ hours a day, the hot-swap sockets changed everything. I\'m on silent tactiles now, previously couldn\'t swap without desoldering. Build quality feels like a luxury item.',
    tag: 'Verified Purchase',
    accent: '#7B5CF0',
    date: 'Jan 2025',
  },
  {
    name: 'Dmitri Volkov',
    role: 'Hardware Reviewer · TechVault',
    avatar: 'DV',
    stars: 5,
    text: 'I\'ve reviewed 200+ keyboards. This is the first sub-$300 board that competes directly with $500+ customs. The CNC aluminum, the RGB uniformity, the wireless latency — it\'s absurd value.',
    tag: 'Press Review',
    accent: '#FF2D78',
    date: 'Feb 2025',
  },
]

export default function Reviews() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const cardsRef = useRef([])
  const statsRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 85%' }
        }
      )

      gsap.fromTo(cardsRef.current,
        { opacity: 0, y: 60, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: cardsRef.current[0], start: 'top 85%' }
        }
      )

      gsap.fromTo(statsRef.current?.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 85%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="reviews" ref={sectionRef} className="py-32 relative"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #070710 100%)' }}>

      {/* Diagonal grid decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -right-20 top-1/4 w-64 h-64 border border-[#00F5D4]/5 rotate-45" />
        <div className="absolute -right-10 top-1/3 w-40 h-40 border border-[#FF2D78]/5 rotate-45" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div ref={headingRef} className="mb-16 text-center" style={{ opacity: 0 }}>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-[#00F5D4]" />
            <span className="font-mono text-xs text-[#00F5D4] tracking-widest uppercase">Verified Users</span>
            <div className="w-8 h-px bg-[#00F5D4]" />
          </div>
          <h2 className="font-heading text-white leading-none"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}>
            THEY SWITCHED.<br />
            <span style={{
              background: 'linear-gradient(90deg, #00F5D4, #7B5CF0, #FF2D78)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>THEY STAYED.</span>
          </h2>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {reviews.map((r, i) => (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="glass review-card p-8 relative overflow-hidden"
              style={{ opacity: 0 }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${r.accent}, transparent)` }} />

              {/* Quote mark */}
              <div className="font-heading text-6xl text-white/5 leading-none mb-4" aria-hidden>"</div>

              {/* Stars */}
              <div className="stars mb-4">{'★'.repeat(r.stars)}</div>

              {/* Review text */}
              <p className="font-body text-white/60 text-base leading-relaxed mb-8">
                {r.text}
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div className="w-10 h-10 flex items-center justify-center font-mono text-xs font-bold"
                  style={{
                    background: `${r.accent}20`,
                    border: `1px solid ${r.accent}40`,
                    color: r.accent
                  }}>
                  {r.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-body font-semibold text-white text-sm">{r.name}</div>
                  <div className="font-mono text-xs text-white/30 mt-0.5">{r.role}</div>
                </div>
                <div>
                  <div className="chip" style={{ borderColor: `${r.accent}40`, color: r.accent }}>
                    {r.tag}
                  </div>
                  <div className="font-mono text-xs text-white/20 text-right mt-1">{r.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust stats */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { val: '4.9 / 5', label: 'Avg Rating', accent: '#00F5D4' },
            { val: '12,400+', label: 'Units Shipped', accent: '#7B5CF0' },
            { val: '98%', label: 'Recommend Rate', accent: '#FF2D78' },
            { val: '2yr', label: 'Global Warranty', accent: '#00F5D4' },
          ].map(({ val, label, accent }) => (
            <div key={label} className="glass p-6 text-center" style={{ opacity: 0 }}>
              <div className="font-heading text-3xl mb-1" style={{ color: accent }}>{val}</div>
              <div className="font-mono text-xs text-white/30 uppercase tracking-widest">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
