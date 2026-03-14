// ─────────────────────────────────────────────────────────────────────────────
// lib/content.ts  —  Single source of truth for all site copy
// Edit here to update any text on the site without touching components.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  name:        'Nexus',
  tagline:     'Ship faster. Break nothing.',
  description: 'The AI-native platform that helps engineering teams ship 10x faster.',
  url:         'https://nexus-landing.vercel.app',
  github:      'https://github.com/semicolon-ai-dev/nexus-landing',
  twitter:     'https://twitter.com/nexus_ai',
  discord:     'https://discord.gg/nexus',
}

export const NAV = {
  links: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing',  href: '#pricing'  },
    { label: 'FAQ',      href: '#faq'      },
  ],
  cta: { label: 'Get started free', href: '#pricing' },
}

export const HERO = {
  badge:        'Now in public beta',
  headline:     'Ship faster.\nBreak nothing.',
  subheadline:  'Nexus is the AI-native platform that gives engineering teams superpowers — automated code review, instant refactors, and zero-downtime deploys.',
  ctaPrimary:   'Join waitlist →',
  ctaSecondary: 'See how it works →',
  finePrint:    'No credit card required · Free forever plan · SOC2 compliant',
  successMsg:   "You're on the list! We'll be in touch.",
  stats: [
    { n: '12k+', label: 'Engineers'   },
    { n: '98%',  label: 'Uptime'      },
    { n: '< 2s', label: 'Review time' },
  ],
}

export const FEATURES = {
  eyebrow:  'Features',
  headline: 'Everything your team needs',
  sub:      'From PR to production, Nexus handles the boring parts so your team can focus on what matters.',
  items: [
    { icon: '⚡', title: 'Instant code review',     desc: 'AI reviews every PR in seconds. Catches bugs, security issues, and performance regressions before they hit prod.' },
    { icon: '🔁', title: 'Automated refactoring',   desc: 'One-click refactors across your entire codebase. Modernize legacy code without touching a single file manually.' },
    { icon: '🚀', title: 'Zero-downtime deploys',   desc: 'Blue-green deployments with automatic rollback. Ship with confidence, any time, any day.' },
    { icon: '📊', title: 'Real-time observability', desc: 'Traces, metrics, and logs in one place. Know exactly what broke, when, and why — in milliseconds.' },
    { icon: '🔒', title: 'Enterprise security',     desc: 'SOC2 Type II, end-to-end encryption, SSO, audit logs. Security that your customers will love.' },
    { icon: '🧠', title: 'Context-aware AI',        desc: 'Nexus learns your codebase over time. Suggestions get smarter the longer you use it.' },
  ],
}

export const PRICING = {
  eyebrow:  'Pricing',
  headline: 'Simple, honest pricing',
  sub:      'No hidden fees. Cancel any time. Start free.',
  annualDiscount: 20,
  tiers: [
    {
      name: 'Starter',
      price: { monthly: 0, annual: 0 },
      desc: 'For solo devs & side projects',
      features: ['5 repos', '100 AI reviews/mo', 'Community support', 'Public repos only'],
      cta: 'Start free',
      highlight: false,
    },
    {
      name: 'Pro',
      price: { monthly: 49, annual: 39 },
      desc: 'For serious engineering teams',
      features: ['Unlimited repos', 'Unlimited AI reviews', 'Priority support', 'Private repos', 'SSO & audit logs', 'Custom rules'],
      cta: 'Start free trial',
      highlight: true,
    },
    {
      name: 'Enterprise',
      price: { monthly: null, annual: null },
      desc: 'For large organizations',
      features: ['Everything in Pro', 'Dedicated infra', 'SLA guarantee', 'Custom AI training', 'On-premise option', 'White-label'],
      cta: 'Contact sales',
      highlight: false,
    },
  ],
}

export const TESTIMONIALS = {
  eyebrow:  'Social proof',
  headline: 'Loved by engineering teams',
  items: [
    {
      quote:  'Nexus cut our PR review time by 80%. It caught 3 critical security issues in the first week alone.',
      name:   'Sarah Chen',
      role:   'CTO @ Pulse Analytics',
      avatar: 'SC',
      color:  'bg-violet-500',
    },
    {
      quote:  "We shipped our entire v2 rewrite in 6 weeks instead of 6 months. I can't imagine going back.",
      name:   'Marcus Webb',
      role:   'Lead Engineer @ Forma',
      avatar: 'MW',
      color:  'bg-blue-500',
    },
    {
      quote:  'The AI context awareness is scary good. It understands our domain-specific patterns better than some of our juniors.',
      name:   'Priya Nair',
      role:   'VP Engineering @ Stackwise',
      avatar: 'PN',
      color:  'bg-emerald-500',
    },
  ],
}

export const FAQ_ITEMS = [
  { q: 'How does the free plan work?',                     a: 'The free plan gives you 5 public repos and 100 AI reviews per month, forever. No credit card required.' },
  { q: 'Can I use Nexus with my existing CI/CD pipeline?', a: 'Yes. Nexus integrates with GitHub Actions, GitLab CI, CircleCI, Jenkins, and any webhook-compatible system.' },
  { q: 'How is my code kept secure?',                      a: 'All code is encrypted in transit and at rest. We are SOC2 Type II certified and never train models on your private code.' },
  { q: 'What languages are supported?',                    a: 'TypeScript, JavaScript, Python, Go, Rust, Java, C#, Ruby, and PHP. More languages added monthly.' },
  { q: 'Can I cancel any time?',                           a: 'Yes. No lock-in, no cancellation fees. Cancel from your dashboard in one click.' },
  { q: 'Is there a self-hosted option?',                   a: 'Yes — available on the Enterprise plan. We provide a Docker image and full infrastructure documentation.' },
]

export const FAQ_SECTION = {
  eyebrow:  'FAQ',
  headline: 'Frequently asked questions',
}

export const CTA_SECTION = {
  eyebrow:       'Get started today',
  headline:      'Your team ships faster.\nStarting now.',
  sub:           'Join 12,000+ engineers already using Nexus to review code, refactor faster, and deploy with confidence.',
  ctaPrimary:    'Start for free →',
  ctaSecondary:  'Talk to sales',
  finePrint:     'No credit card required. Free plan forever.',
}

export const FOOTER = {
  navLinks: ['Features', 'Pricing', 'Docs', 'Blog', 'Changelog', 'Status'],
  social: [
    { label: 'GitHub',  initial: 'G', href: SITE.github  },
    { label: 'Twitter', initial: 'T', href: SITE.twitter },
    { label: 'Discord', initial: 'D', href: SITE.discord },
  ],
  legal: [
    { label: 'Privacy',  href: '#' },
    { label: 'Terms',    href: '#' },
    { label: 'Security', href: '#' },
  ],
  copy: `© ${new Date().getFullYear()} Nexus Inc. All rights reserved.`,
}
