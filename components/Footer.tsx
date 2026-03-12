export function Footer() {
  return (
    <footer className="border-t border-white/8 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-violet-600 rounded-lg" />
          <span className="font-black">Nexus</span>
        </div>
        <p className="text-zinc-600 text-sm">© 2026 Nexus Inc. All rights reserved.</p>
        <div className="flex gap-6 text-sm text-zinc-500">
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#" className="hover:text-white transition">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
