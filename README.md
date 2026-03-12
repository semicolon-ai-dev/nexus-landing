# Nexus — SaaS Landing Page

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-ff0055?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

> A high-converting, fully animated SaaS landing page. Built with AI assistance in under 3 hours.

![Nexus Preview](./public/preview.png)

## Features

- ⚡ **Next.js 15 App Router** — RSC, streaming, optimal performance
- 🎨 **Tailwind CSS + custom design system** — dark mode, glassmorphism, gradients
- 🌀 **Framer Motion animations** — scroll-triggered reveals, hero parallax, stagger effects
- 📱 **Fully responsive** — mobile-first, tested on all screen sizes
- ♿ **Accessible** — ARIA labels, keyboard nav, focus management
- 🚀 **Vercel-ready** — zero config deployment
- 📊 **Sections**: Hero, Features, Pricing (3 tiers), Testimonials, FAQ, CTA, Footer

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS 3.4 |
| Animations | Framer Motion 11 |
| Icons | Lucide React |
| Fonts | Geist (Vercel) |
| Deploy | Vercel |

## Getting Started

```bash
git clone https://github.com/semicolon-ai-dev/nexus-landing
cd nexus-landing
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

All content is in `lib/content.ts` — change copy, pricing, features, testimonials without touching components.

```ts
// lib/content.ts
export const HERO = {
  headline: "Ship faster with AI",
  subheadline: "...",
  cta: "Get started free",
}
```

## Project Structure

```
nexus-landing/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   └── Footer.tsx
├── lib/
│   └── content.ts
└── public/
```

## Built With AI Assistance

This project was scaffolded, designed, and iterated using:
- **Claude Max** — architecture decisions & component logic
- **ChatGPT Pro** — copywriting & conversion optimization
- **Cursor Ultra** — inline code generation & refactoring
- **Perplexity Max** — research on landing page best practices

**Total build time: ~2.5 hours.** Zero prior template used.

---

MIT License © 2026 [semicolon-ai-dev](https://github.com/semicolon-ai-dev)
