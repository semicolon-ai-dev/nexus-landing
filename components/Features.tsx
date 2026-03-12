export function Features() {
  const features = [
    { icon: '⚡', title: 'Instant code review', desc: 'AI reviews every PR in seconds. Catches bugs, security issues, and performance regressions before they hit prod.' },
    { icon: '🔁', title: 'Automated refactoring', desc: 'One-click refactors across your entire codebase. Modernize legacy code without touching a single file manually.' },
    { icon: '🚀', title: 'Zero-downtime deploys', desc: 'Blue-green deployments with automatic rollback. Ship with confidence, any time, any day.' },
    { icon: '📊', title: 'Real-time observability', desc: 'Traces, metrics, and logs in one place. Know exactly what broke, when, and why — in milliseconds.' },
    { icon: '🔒', title: 'Enterprise security', desc: 'SOC2 Type II, end-to-end encryption, SSO, audit logs. Security that your customers will love.' },
    { icon: '🧠', title: 'Context-aware AI', desc: 'Nexus learns your codebase over time. Suggestions get smarter the longer you use it.' },
  ]
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Everything your team needs</h2>
          <p className="text-zinc-400 text-xl max-w-2xl mx-auto">From PR to production, Nexus handles the boring parts so your team can focus on what matters.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/3 border border-white/8 hover:border-violet-500/30 transition-all group">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
