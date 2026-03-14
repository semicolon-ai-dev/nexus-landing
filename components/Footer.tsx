import { FOOTER, SITE } from '@/lib/content'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-violet-600 rounded-lg" />
            <span className="font-black text-lg">{SITE.name}</span>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-8 text-sm text-zinc-500">
            {FOOTER.navLinks.map(l => (
              <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex gap-4">
            {FOOTER.social.map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                aria-label={l.label}
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all text-xs font-bold">
                {l.initial}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-sm">{FOOTER.copy}</p>
          <div className="flex gap-6 text-sm text-zinc-500">
            {FOOTER.legal.map(l => (
              <a key={l.label} href={l.href} className="hover:text-white transition">{l.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
