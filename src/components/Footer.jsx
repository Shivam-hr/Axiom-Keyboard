export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border border-[#00F5D4] relative">
              <div className="absolute inset-1 bg-[#00F5D4] opacity-40" />
              <div className="absolute top-0 left-0 w-1.5 h-1.5 bg-[#00F5D4]" />
            </div>
            <span className="font-heading text-xl tracking-[0.2em] text-white">AXIOM</span>
          </div>

          <div className="flex gap-8">
            {['Privacy', 'Terms', 'Support', 'Media Kit'].map(l => (
              <a key={l} href="#" className="font-mono text-xs text-white/25 hover:text-[#00F5D4] transition-colors tracking-widest uppercase">
                {l}
              </a>
            ))}
          </div>

          <div className="font-mono text-xs text-white/15 tracking-widest">
            © 2025 AXIOM PERIPHERALS INC.
          </div>
        </div>
      </div>
    </footer>
  )
}
