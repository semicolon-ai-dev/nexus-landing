'use client'
import { useState } from 'react'

const FAQS = [
  { q: 'How does the free plan work?', a: 'The free plan gives you 5 public repos and 100 AI reviews per month, forever. No credit card required.' },
  { q: 'Can I use Nexus with my existing CI/CD pipeline?', a: 'Yes. Nexus integrates with GitHub Actions, GitLab CI, CircleCI, Jenkins, and any webhook-compatible system.' },
  { q: 'How is my code kept secure?', a: 'All code is encrypted in transit and at rest. We are SOC2 Type II certified and never train models on your private code.' },
  { q: 'What languages are supported?', a: 'TypeScript, JavaScript, Python, Go, Rust, Java, C#, Ruby, and PHP. More languages added monthly.' },
  { q: 'Can I cancel any time?', a: 'Yes. No lock-in, no cancellation fees. Cancel from your dashboard in one click.' },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-black tracking-tighter text-center mb-16">Frequently asked questions</h2>
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={i} className="border border-white/8 rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left px-6 py-5 font-bold flex justify-between items-center hover:bg-white/3 transition-all">
                {f.q}
                <span className="text-zinc-500 ml-4">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <div className="px-6 pb-5 text-zinc-400 text-sm leading-relaxed">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
