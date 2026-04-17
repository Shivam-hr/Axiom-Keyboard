import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
    )

    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Features', 'Specs', 'Gallery', 'Reviews']

  return (
    <nav ref={navRef} style={{ opacity: 0 }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border border-[#00F5D4] relative">
            <div className="absolute inset-1 bg-[#00F5D4] opacity-40" />
            <div className="absolute top-0 left-0 w-2 h-2 bg-[#00F5D4]" />
          </div>
          <span className="font-heading text-2xl tracking-[0.2em] text-white">AXIOM</span>
          <span className="chip">X1</span>
        </div>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="font-mono text-xs tracking-widest text-white/50 hover:text-[#00F5D4] transition-colors duration-300 uppercase"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <span className="hidden md:block font-mono text-xs text-white/30 tracking-widest">$289</span>
          <button className="btn-cyber text-xs">Pre-Order</button>
        </div>
      </div>
    </nav>
  )
}
