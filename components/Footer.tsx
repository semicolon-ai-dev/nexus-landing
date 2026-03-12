export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-white/[0.08] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-violet-600 rounded-lg" />
            <span className="font-black text-lg">Nexus</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-zinc-500">
            {['Features', 'Pricing', 'Docs', 'Blog', 'Changelog', 'Status'].map(l => (
              <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
            ))}
          </div>
          <div className="flex gap-4">
            {[
              { label: 'GitHub', href: '#' },
              { label: 'Twitter', href: '#' },
              { label: 'Discord', href: '#' },
            ].map(l => (
              <a key={l.label} href={l.href}
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all text-xs font-bold">
                {l.label[0]}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-sm">© {year} Nexus Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Security</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
