'use client'
import { useEffect, useState } from 'react'

const links = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing',  href: '#pricing' },
  { label: 'FAQ',      href: '#faq' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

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
          <span className="font-black text-lg tracking-tight">Nexus</span>
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.label} href={l.href}
              className="text-sm text-zinc-400 hover:text-white transition-colors font-medium">
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a href="#pricing"
            className="hidden sm:block text-sm text-zinc-400 hover:text-white transition-colors font-medium">
            Log in
          </a>
          <a href="#pricing"
            className="bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm px-5 py-2 rounded-xl transition-all">
            Get started free
          </a>
        </div>
      </div>
    </nav>
  )
}
