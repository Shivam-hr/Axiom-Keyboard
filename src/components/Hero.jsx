import { useEffect, useRef, Suspense } from 'react'
import { gsap } from 'gsap'
import KeyboardScene from '../three/KeyboardScene'

export default function Hero() {
  const tagRef = useRef()
  const h1Ref = useRef()
  const subRef = useRef()
  const btnsRef = useRef()
  const statsRef = useRef()
  const lineRef = useRef()

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 })

    tl.fromTo(tagRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' }
    )
    .fromTo(lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.8, ease: 'power3.out' }, '-=0.2'
    )
    .fromTo(h1Ref.current.children,
      { opacity: 0, y: 80, skewY: 3 },
      { opacity: 1, y: 0, skewY: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(subRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
      '-=0.3'
    )
    .fromTo(btnsRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power2.out' },
      '-=0.3'
    )
    .fromTo(statsRef.current.children,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
      '-=0.2'
    )
  }, [])

  return (
    <section className="relative min-h-screen grid-bg flex items-center overflow-hidden">

      {/* Background glow orbs */}
      <div className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,245,212,0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,45,120,0.06) 0%, transparent 70%)' }} />

      {/* Diagonal decorative lines */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 diag-line" />
      <div className="absolute right-8 top-1/3 diag-line" style={{ height: '80px' }} />

      <div className="max-w-7xl mx-auto px-6 w-full pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-80px)]">

          {/* Left — Text Content */}
          <div className="flex flex-col justify-center z-10">

            {/* Tag line */}
            <div ref={tagRef} className="flex items-center gap-3 mb-6" style={{ opacity: 0 }}>
              <span className="hero-tag">New Era. 2025</span>
              <div className="flex-1 max-w-16 h-px bg-[#00F5D4] opacity-50" />
              <span className="chip">Limited Drop</span>
            </div>

            {/* Accent line */}
            <div ref={lineRef} className="w-12 h-px bg-[#00F5D4] mb-4 origin-left" style={{ transform: 'scaleX(0)' }} />

            {/* Main headline */}
            <h1 ref={h1Ref} className="font-heading text-white leading-none mb-6 overflow-hidden"
              style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)' }}>
              <span className="block">ENGINEERED</span>
              <span className="block" style={{
                background: 'linear-gradient(90deg, #00F5D4, #7B5CF0)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>FOR</span>
              <span className="block">DOMINANCE</span>
            </h1>

            {/* Subtext */}
            <p ref={subRef} className="font-body text-white/50 text-lg leading-relaxed max-w-md mb-8"
              style={{ opacity: 0 }}>
              The AXIOM X1 redefines tactile precision. Hot-swap switches,
              per-key RGB, CNC-milled aluminum — built for those who refuse to compromise.
            </p>

            {/* Buttons */}
            <div ref={btnsRef} className="flex flex-wrap gap-4 mb-12">
              <button className="btn-cyber">Order Now — $289</button>
              <button className="btn-plasma">Watch Demo</button>
            </div>

            {/* Stats row */}
            <div ref={statsRef} className="flex gap-8 pt-6 border-t border-white/5">
              {[
                { val: '8000Hz', label: 'Polling Rate' },
                { val: '87', label: 'Keys' },
                { val: 'RGB', label: 'Per-Key' },
                { val: '1ms', label: 'Response' },
              ].map(({ val, label }) => (
                <div key={label} style={{ opacity: 0 }}>
                  <div className="font-heading text-2xl text-[#00F5D4] tracking-wide">{val}</div>
                  <div className="font-mono text-xs text-white/30 uppercase tracking-widest mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — 3D Scene */}
          <div className="relative h-[420px] lg:h-[580px]">
            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#00F5D4] opacity-40 z-10 pointer-events-none" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-[#00F5D4] opacity-40 z-10 pointer-events-none" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-[#FF2D78] opacity-40 z-10 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#FF2D78] opacity-40 z-10 pointer-events-none" />

            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="font-mono text-xs text-[#00F5D4] tracking-widest animate-pulse">
                  INITIALIZING 3D...
                </div>
              </div>
            }>
              <KeyboardScene />
            </Suspense>

            {/* Overlay label */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-white/20 tracking-widest whitespace-nowrap pointer-events-none">
              DRAG TO ROTATE · SCROLL TO EXPLORE
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-mono text-xs text-white/20 tracking-widest">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#00F5D4] to-transparent" />
        </div>
      </div>
    </section>
  )
}
