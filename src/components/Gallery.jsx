import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const images = [
  {
    url: 'https://images.unsplash.com/photo-1627827964398-4c73426f42df?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    label: 'Top View',
    span: 'md:col-span-2',
    h: 'h-72',
  },
  {
    url: 'https://images.unsplash.com/photo-1636036824578-d0d300a4effb?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    label: 'Side Profile',
    span: '',
    h: 'h-72',
  },
  {
    url: 'https://images.unsplash.com/photo-1674621703172-ef68b33e52da?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    label: 'RGB Detail',
    span: '',
    h: 'h-72',
  },
  {
    url: 'https://images.unsplash.com/photo-1656711081969-9d16ebc2d210?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    label: 'Workspace Setup',
    span: 'md:col-span-2',
    h: 'h-72',
  },
]

export default function Gallery() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const imgRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 85%' }
        }
      )

      imgRefs.current.forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, scale: 0.9, y: 40 },
          {
            opacity: 1, scale: 1, y: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' }
          }
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="gallery" ref={sectionRef} className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div ref={headingRef} className="flex items-end justify-between mb-12" style={{ opacity: 0 }}>
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-[#FF2D78]" />
              <span className="font-mono text-xs text-[#FF2D78] tracking-widest uppercase">Visual Gallery</span>
            </div>
            <h2 className="font-heading text-white leading-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}>
              SEE EVERY<br />
              <span style={{
                background: 'linear-gradient(90deg, #FF2D78, #7B5CF0)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>ANGLE.</span>
            </h2>
          </div>
          <div className="hidden md:block font-mono text-xs text-white/20 tracking-widest text-right">
            AXIOM X1<br />PRESS KIT 2025
          </div>
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <div
              key={i}
              ref={el => imgRefs.current[i] = el}
              className={`gallery-img ${img.span} ${img.h} relative`}
              style={{ opacity: 0 }}
            >
              <img
                src={img.url}
                alt={img.label}
                loading="lazy"
              />
              {/* Label overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                <span className="font-mono text-xs text-[#00F5D4] tracking-widest uppercase">{img.label}</span>
              </div>

              {/* Corner marker */}
              <div className="absolute top-3 right-3 font-mono text-xs text-white/20">
                {String(i + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <div className="h-px flex-1 bg-white/5" />
          <span className="font-mono text-xs text-white/20 tracking-widest">ACTUAL PRODUCT MAY VARY SLIGHTLY</span>
          <div className="h-px flex-1 bg-white/5" />
        </div>
      </div>
    </section>
  )
}
