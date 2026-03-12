export function Pricing() {
  const tiers = [
    { name: 'Starter', price: 0, desc: 'For solo devs & side projects', features: ['5 repos', '100 AI reviews/mo', 'Community support', 'Public repos only'], cta: 'Start free' },
    { name: 'Pro', price: 49, desc: 'For serious engineering teams', features: ['Unlimited repos', 'Unlimited AI reviews', 'Priority support', 'Private repos', 'SSO & audit logs', 'Custom rules'], cta: 'Start free trial', highlight: true },
    { name: 'Enterprise', price: null, desc: 'For large organizations', features: ['Everything in Pro', 'Dedicated infra', 'SLA guarantee', 'Custom AI training', 'On-premise option', 'White-label'], cta: 'Contact sales' },
  ]
  return (
    <section className="py-32 px-6 bg-white/2">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Simple, honest pricing</h2>
          <p className="text-zinc-400 text-xl">No hidden fees. Cancel any time. Start free.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <div key={i} className={`p-8 rounded-3xl border ${t.highlight ? 'bg-violet-600 border-violet-500 scale-105' : 'bg-white/3 border-white/8'}`}>
              <p className="text-sm font-bold uppercase tracking-widest mb-1 opacity-60">{t.name}</p>
              <p className="text-4xl font-black mb-1">{t.price === null ? 'Custom' : t.price === 0 ? 'Free' : `$${t.price}`}</p>
              {t.price !== null && t.price > 0 && <p className="text-xs opacity-50 mb-4">/month per workspace</p>}
              <p className="text-sm opacity-70 mb-6">{t.desc}</p>
              <ul className="space-y-2 mb-8">{t.features.map((f, j) => <li key={j} className="text-sm flex gap-2"><span className="opacity-60">✓</span>{f}</li>)}</ul>
              <button className={`w-full py-3 rounded-xl font-bold transition-all ${t.highlight ? 'bg-white text-violet-700 hover:bg-zinc-100' : 'bg-white/10 hover:bg-white/20 text-white'}`}>{t.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
