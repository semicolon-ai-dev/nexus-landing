'use client'
import { motion } from 'framer-motion'

const items = [
  {
    quote: 'Nexus cut our PR review time by 80%. It caught 3 critical security issues in the first week alone.',
    name: 'Sarah Chen', role: 'CTO @ Pulse Analytics',
    avatar: 'SC', color: 'bg-violet-500',
  },
  {
    quote: "We shipped our entire v2 rewrite in 6 weeks instead of 6 months. I can't imagine going back.",
    name: 'Marcus Webb', role: 'Lead Engineer @ Forma',
    avatar: 'MW', color: 'bg-blue-500',
  },
  {
    quote: 'The AI context awareness is scary good. It understands our domain-specific patterns better than some of our juniors.',
    name: 'Priya Nair', role: 'VP Engineering @ Stackwise',
    avatar: 'PN', color: 'bg-emerald-500',
  },
]

export function Testimonials() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-bold uppercase tracking-widest mb-3">Social proof</p>
          <h2 className="text-4xl font-black tracking-tighter">Loved by engineering teams</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/[0.08] flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} className="text-amber-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-zinc-300 leading-relaxed mb-6 flex-1">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center font-black text-sm text-white flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-zinc-500 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
