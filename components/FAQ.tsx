'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FAQ_ITEMS, FAQ_SECTION } from '@/lib/content'

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-bold uppercase tracking-widest mb-3">{FAQ_SECTION.eyebrow}</p>
          <h2 className="text-4xl font-black tracking-tighter">{FAQ_SECTION.headline}</h2>
        </div>
        <div className="space-y-3">
          {FAQ_ITEMS.map((f, i) => (
            <div key={i} className="border border-white/[0.08] rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left px-6 py-5 font-bold flex justify-between items-center hover:bg-white/[0.03] transition-all"
                aria-expanded={open === i}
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
                    <p className="px-6 pb-5 pt-3 text-zinc-400 text-sm leading-relaxed border-t border-white/[0.05]">
                      {f.a}
                    </p>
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
