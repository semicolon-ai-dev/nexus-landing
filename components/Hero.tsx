'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { HERO } from '@/lib/content'

export function Hero() {
  const [email,     setEmail]     = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.includes('@')) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        const d = await res.json()
        setError(d.error || 'Something went wrong.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-16">
      {/* Background glows */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-950/30 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-violet-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Beta badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-sm text-zinc-400 mb-8"
        >
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          {HERO.badge}
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-6xl md:text-8xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent leading-none pb-2"
        >
          {HERO.headline.split('\n').map((line, i) => (
            <span key={i}>{line}{i < HERO.headline.split('\n').length - 1 && <br />}</span>
          ))}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {HERO.subheadline}
        </motion.p>

        {/* Waitlist form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-4"
        >
          {submitted ? (
            <div className="inline-flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-2xl px-8 py-4 text-lg font-bold">
              <span className="text-2xl">🎉</span>
              {HERO.successMsg}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-white/5 border border-white/10 text-white placeholder-zinc-600 rounded-2xl px-5 py-4 text-base outline-none focus:border-violet-500/50 focus:bg-white/8 transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-white text-zinc-950 font-bold px-8 py-4 rounded-2xl hover:bg-zinc-100 transition-all hover:scale-105 disabled:opacity-60 disabled:scale-100 whitespace-nowrap"
              >
                {loading ? 'Joining...' : HERO.ctaPrimary}
              </button>
            </form>
          )}
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mb-6"
        >
          <a href="#features"
            className="bg-white/5 border border-white/10 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/10 transition-all text-lg inline-block">
            {HERO.ctaSecondary}
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="text-sm text-zinc-600"
        >
          {HERO.finePrint}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto border-t border-white/5 pt-10"
        >
          {HERO.stats.map(s => (
            <div key={s.label} className="text-center">
              <p className="text-2xl font-black text-white">{s.n}</p>
              <p className="text-xs text-zinc-600 mt-1 uppercase tracking-widest font-bold">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
