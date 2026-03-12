'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

const tiers = [
  {
    name: 'Starter', price: { monthly: 0, annual: 0 }, desc: 'For solo devs & side projects',
    features: ['5 repos', '100 AI reviews/mo', 'Community support', 'Public repos only'],
    cta: 'Start free', highlight: false,
  },
  {
    name: 'Pro', price: { monthly: 49, annual: 39 }, desc: 'For serious engineering teams',
    features: ['Unlimited repos', 'Unlimited AI reviews', 'Priority support', 'Private repos', 'SSO & audit logs', 'Custom rules'],
    cta: 'Start free trial', highlight: true,
  },
  {
    name: 'Enterprise', price: { monthly: null, annual: null }, desc: 'For large organizations',
    features: ['Everything in Pro', 'Dedicated infra', 'SLA guarantee', 'Custom AI training', 'On-premise option', 'White-label'],
    cta: 'Contact sales', highlight: false,
  },
]

export function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="py-32 px-6 bg-white/[0.02]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-violet-400 text-sm font-bold uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Simple, honest pricing</h2>
          <p className="text-zinc-400 text-xl mb-8">No hidden fees. Cancel any time. Start free.</p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full p-1">
            <button onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                !annual ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}>Monthly</button>
            <button onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${
                annual ? 'bg-white text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}>
              Annual
              <span className="text-[10px] bg-emerald-500 text-white px-1.5 py-0.5 rounded-full font-black">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {tiers.map((t, i) => {
            const price = annual ? t.price.annual : t.price.monthly
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`p-8 rounded-3xl border ${
                  t.highlight
                    ? 'bg-violet-600 border-violet-500 scale-105 shadow-2xl shadow-violet-500/20'
                    : 'bg-white/[0.03] border-white/[0.08]'
                }`}
              >
                <p className="text-sm font-bold uppercase tracking-widest mb-1 opacity-70">{t.name}</p>
                <p className="text-4xl font-black mb-1">
                  {price === null ? 'Custom' : price === 0 ? 'Free' : `$${price}`}
                </p>
                {price !== null && price > 0 && (
                  <p className="text-xs opacity-50 mb-4">/month per workspace</p>
                )}
                {price === null && <p className="text-xs opacity-50 mb-4">talk to us</p>}
                {price === 0 && <p className="text-xs opacity-50 mb-4">forever</p>}
                <p className="text-sm opacity-70 mb-6">{t.desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {t.features.map(f => (
                    <li key={f} className="text-sm flex gap-2 items-center">
                      <span className="opacity-60 text-base">✓</span>{f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3.5 rounded-xl font-bold transition-all hover:scale-105 ${
                  t.highlight
                    ? 'bg-white text-violet-700 hover:bg-zinc-100'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}>{t.cta}</button>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
