'use client'
import { motion } from 'framer-motion'
import { FEATURES } from '@/lib/content'

export function Features() {
  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-bold uppercase tracking-widest mb-3">{FEATURES.eyebrow}</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">{FEATURES.headline}</h2>
          <p className="text-zinc-400 text-xl max-w-2xl mx-auto">{FEATURES.sub}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.items.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/[0.08] hover:border-violet-500/30 hover:bg-white/[0.05] transition-all group cursor-default"
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
