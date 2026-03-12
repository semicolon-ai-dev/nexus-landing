'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FAQS = [
  { q: 'How does the free plan work?',                    a: 'The free plan gives you 5 public repos and 100 AI reviews per month, forever. No credit card required.' },
  { q: 'Can I use Nexus with my existing CI/CD pipeline?', a: 'Yes. Nexus integrates with GitHub Actions, GitLab CI, CircleCI, Jenkins, and any webhook-compatible system.' },
  { q: 'How is my code kept secure?',                     a: 'All code is encrypted in transit and at rest. We are SOC2 Type II certified and never train models on your private code.' },
  { q: 'What languages are supported?',                   a: 'TypeScript, JavaScript, Python, Go, Rust, Java, C#, Ruby, and PHP. More languages added monthly.' },
  { q: 'Can I cancel any time?',                          a: 'Yes. No lock-in, no cancellation fees. Cancel from your dashboard in one click.' },
  { q: 'Is there a self-hosted option?',                  a: 'Yes — available on the Enterprise plan. We provide a Docker image and full infrastructure documentation.' },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="faq" className="py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-bold uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="text-4xl font-black tracking-tighter">Frequently asked questions</h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={i} className="border border-white/[0.08] rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left px-6 py-5 font-bold flex justify-between items-center hover:bg-white/[0.03] transition-all"
              >
                <span>{f.q}</span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-zinc-500 ml-4 text-xl flex-shrink-0 leading-none"
                >+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-zinc-400 text-sm leading-relaxed border-t border-white/[0.05]">
                      {f.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
