import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef()
  const priceRef = useRef()
  const contentRef = useRef()
  const btnRef = useRef()
  const [price, setPrice] = useState(0)
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: contentRef.current, start: 'top 80%' }
        }
      )

      // Counter trigger
      ScrollTrigger.create({
        trigger: priceRef.current,
        start: 'top 80%',
        onEnter: () => {
          if (!triggered) {
            setTriggered(true)
            let count = 0
            const target = 289
            const duration = 1200
            const step = duration / target
            const timer = setInterval(() => {
              count += Math.ceil(target / 60)
              if (count >= target) {
                count = target
                clearInterval(timer)
              }
              setPrice(count)
            }, step)
          }
        }
      })

      gsap.fromTo(btnRef.current,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)',
          scrollTrigger: { trigger: btnRef.current, start: 'top 85%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [triggered])

  return (
    <section ref={sectionRef} className="py-40 relative overflow-hidden grid-bg">

      {/* Glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px]"
          style={{ background: 'radial-gradient(ellipse, rgba(0,245,212,0.07) 0%, rgba(123,92,240,0.05) 40%, transparent 70%)' }} />
      </div>

      {/* Animated corner brackets */}
      <div className="absolute top-12 left-12 w-16 h-16 border-t-2 border-l-2 border-[#00F5D4] opacity-30" />
      <div className="absolute top-12 right-12 w-16 h-16 border-t-2 border-r-2 border-[#00F5D4] opacity-30" />
      <div className="absolute bottom-12 left-12 w-16 h-16 border-b-2 border-l-2 border-[#FF2D78] opacity-30" />
      <div className="absolute bottom-12 right-12 w-16 h-16 border-b-2 border-r-2 border-[#FF2D78] opacity-30" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div ref={contentRef}>

          {/* Tag */}
          <div className="flex items-center justify-center gap-4 mb-6" style={{ opacity: 0 }}>
            <div className="w-12 h-px bg-[#00F5D4] opacity-50" />
            <span className="font-mono text-xs text-[#00F5D4] tracking-widest uppercase">Limited Drop · While Stocks Last</span>
            <div className="w-12 h-px bg-[#00F5D4] opacity-50" />
          </div>

          {/* Headline */}
          <h2 className="font-heading text-white leading-none mb-4" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', opacity: 0 }}>
            YOUR NEXT<br />
            <span style={{
              background: 'linear-gradient(135deg, #00F5D4 0%, #7B5CF0 50%, #FF2D78 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>UNFAIR EDGE.</span>
          </h2>

          {/* Subtext */}
          <p className="font-body text-white/40 text-lg max-w-xl mx-auto mb-12" style={{ opacity: 0 }}>
            Join 12,400+ gamers and professionals who already made the switch.
            Free worldwide shipping. 30-day returns.
          </p>

          {/* Price */}
          <div ref={priceRef} className="mb-8" style={{ opacity: 0 }}>
            <div className="flex items-center justify-center gap-4">
              <span className="font-mono text-lg text-white/25 line-through">$349</span>
              <span className="counter-num">${price}</span>
              <span className="chip bg-[#FF2D78]/10 border-[#FF2D78]/30 text-[#FF2D78]">SAVE $60</span>
            </div>
            <div className="font-mono text-xs text-white/25 mt-2 tracking-widest">
              OR 4 × $72.25 INTEREST-FREE · KLARNA
            </div>
          </div>

          {/* CTA Button */}
          <div ref={btnRef} className="flex flex-col items-center gap-4" style={{ opacity: 0 }}>
            <button
              className="pulse-btn relative px-16 py-5 font-mono text-sm tracking-widest uppercase text-[#050508] font-bold overflow-hidden group"
              style={{ background: '#00F5D4', border: 'none', cursor: 'none' }}
            >
              <span className="relative z-10">Add to Cart — $289</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            </button>

            {/* Trust signals */}
            <div className="flex flex-wrap justify-center gap-6 mt-4">
              {[
                '🌍 Free Worldwide Shipping',
                '🔄 30-Day Returns',
                '🛡️ 2yr Warranty',
                '⚡ Ships in 3 Days',
              ].map(signal => (
                <span key={signal} className="font-mono text-xs text-white/30 tracking-wide">{signal}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
