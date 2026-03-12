export function Testimonials() {
  const items = [
    { quote: 'Nexus cut our PR review time by 80%. It caught 3 critical security issues in the first week alone.', name: 'Sarah Chen', role: 'CTO @ Pulse Analytics' },
    { quote: "We shipped our entire v2 rewrite in 6 weeks instead of 6 months. I can't imagine going back.", name: 'Marcus Webb', role: 'Lead Engineer @ Forma' },
    { quote: 'The AI context awareness is scary good. It understands our domain-specific patterns better than some of our juniors.', name: 'Priya Nair', role: 'VP Engineering @ Stackwise' },
  ]
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-black tracking-tighter text-center mb-16">Loved by engineering teams</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/3 border border-white/8">
              <p className="text-zinc-300 leading-relaxed mb-6">"{t.quote}"</p>
              <div>
                <p className="font-bold text-sm">{t.name}</p>
                <p className="text-zinc-500 text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
