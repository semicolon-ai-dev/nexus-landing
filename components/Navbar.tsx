'use client'
import { useEffect, useState } from 'react'
import { NAV, SITE } from '@/lib/content'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#030712]/90 backdrop-blur-lg border-b border-white/5' : ''
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-7 h-7 bg-violet-600 rounded-lg group-hover:bg-violet-500 transition-colors" />
          <span className="font-black text-lg tracking-tight">{SITE.name}</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV.links.map(l => (
            <a key={l.label} href={l.href}
              className="text-sm text-zinc-400 hover:text-white transition-colors font-medium">
              {l.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <a href={NAV.cta.href}
            className="text-sm text-zinc-400 hover:text-white transition-colors font-medium">
            Log in
          </a>
          <a href={NAV.cta.href}
            className="bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm px-5 py-2 rounded-xl transition-all">
            {NAV.cta.label}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden bg-[#030712]/95 backdrop-blur-lg border-b border-white/5 px-6 pb-6 pt-2 space-y-4">
          {NAV.links.map(l => (
            <a key={l.label} href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block text-zinc-400 hover:text-white font-medium text-sm py-1">
              {l.label}
            </a>
          ))}
          <a href={NAV.cta.href}
            onClick={() => setMenuOpen(false)}
            className="block bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm px-5 py-3 rounded-xl transition-all text-center">
            {NAV.cta.label}
          </a>
        </div>
      )}
    </nav>
  )
}
