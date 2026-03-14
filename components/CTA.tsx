'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { CTA_SECTION } from '@/lib/content'

export function CTA() {
  const [email,     setEmail]     = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading,   setLoading]   = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.includes('@')) return
    setLoading(true)
    try {
      await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/20 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-violet-400 text-sm font-bold uppercase tracking-widest mb-4"
        >
          {CTA_SECTION.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-6xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent leading-tight"
        >
          {CTA_SECTION.headline.split('\n').map((line, i, arr) => (
            <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
          ))}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed"
        >
          {CTA_SECTION.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {submitted ? (
            <div className="inline-flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-2xl px-8 py-4 text-lg font-bold">
              <span className="text-2xl">🚀</span>
              You&apos;re in! We&apos;ll reach out soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto mb-4">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-white/5 border border-white/10 text-white placeholder-zinc-600 rounded-2xl px-5 py-4 text-base outline-none focus:border-violet-500/50 transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-violet-600 hover:bg-violet-500 text-white font-bold px-8 py-4 rounded-2xl transition-all hover:scale-105 disabled:opacity-60 whitespace-nowrap"
              >
                {loading ? 'Joining...' : CTA_SECTION.ctaPrimary}
              </button>
            </form>
          )}
          {!submitted && (
            <>
              <a href="#pricing"
                className="text-zinc-500 hover:text-zinc-300 text-sm font-medium transition-colors underline underline-offset-4 block mb-4">
                {CTA_SECTION.ctaSecondary}
              </a>
              <p className="text-xs text-zinc-600">{CTA_SECTION.finePrint}</p>
            </>
          )}
        </motion.div>
      </div>
    </section>
  )
}
