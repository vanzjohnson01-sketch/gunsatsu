export type StageArtKind = 'stage-qr' | 'stage-site' | 'stage-apps'

export type PortfolioArtKind = 'expedito-3d' | 'review-qr' | 'shop-site' | 'motion-studio'

export type FeaturedProject = {
  id: string
  cutCode: string
  category: string
  title: string
  description: string
  liveUrl?: string
  liveLabel?: string
  serviceOption: string
  stack: string[]
  artKind: PortfolioArtKind
}

export type ServiceItem = {
  id: string
  icon: 'globe' | 'layers' | 'star' | 'qr' | 'box' | 'cloud'
  title: string
  description: string
}

export type PricingTier = {
  id: string
  name: string
  priceMain: string
  priceSub?: string
  serviceOption: string
}

export type FaqItem = {
  question: string
  answer: string
}

export type PortfolioStage = {
  id: string
  stageLabel: string
  price: string
  featured: boolean
  cutCode: string
  headline: string
  desc: string
  deliverables: string[]
  note: string
  tags: string[]
  stack: string[]
  artKind: StageArtKind
}

export const FILTER_ALL = 'All'

export const STUDY_FILTERS: string[] = [
  FILTER_ALL,
  'Web',
  'Web Apps',
  'AI Film',
  'AI Visuals',
  'Mobile',
  'Reviews & QR',
]

export const STACK_GROUPS = [
  {
    id: 'lang' as const,
    tabLabel: 'LANG',
    shortLabel: 'Lang & FW:',
    items: [
      'Java',
      'Python',
      'C#',
      'TypeScript',
      'JavaScript',
      'Next.js',
      'React',
      'FastAPI',
      'Django',
      'Tailwind',
      'Framer Motion',
    ],
  },
  {
    id: 'data' as const,
    tabLabel: 'DATA',
    shortLabel: 'Data & Ops:',
    items: [
      'PostgreSQL',
      'MySQL',
      'Prisma',
      'Redis',
      'Supabase',
      'Git',
      'Postman',
      'Docker',
      'Vercel',
      'Render',
    ],
  },
  {
    id: 'ai' as const,
    tabLabel: 'AI',
    shortLabel: 'AI Dev:',
    items: ['Claude', 'Gemini', 'Codex', 'Copilot', 'Antigravity'],
  },
] as const

export const STAGES: PortfolioStage[] = [
  {
    id: 'stage-01',
    stageLabel: 'STAGE 01 · REVIEW & QR KIT',
    price: '$19 · ₱1,200',
    featured: true,
    cutCode: 'SEQ-01_SC-03_CUT-12',
    headline: 'Automated review links & QR codes for local shops',
    desc: 'Turn walk-in customers into 5-star reviews in seconds. Includes custom branded QR standee files, direct mobile review links, and frictionless feedback capture.',
    deliverables: [
      'Custom short review link + high-res printable QR posters & counter cards.',
      'Mobile-first landing screen requiring zero app downloads.',
      'Smart feedback routing to protect shop reputation and boost Google reviews.',
    ],
    note: 'Fast 24–48 hour turnaround tailored for cafes, salons, clinics, and local retail shops.',
    tags: ['Web', 'Reviews & QR', 'Mobile'],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Vercel'],
    artKind: 'stage-qr',
  },
  {
    id: 'stage-02',
    stageLabel: 'STAGE 02 · SHOP WEBSITE + REVIEWS',
    price: '$55 · ₱3,500',
    featured: false,
    cutCode: 'SEQ-01_SC-04_CUT-18',
    headline: 'Custom website with built-in review booster',
    desc: 'A fast, custom-designed business website paired with automated review links & QR codes so local shops look credible online and steadily grow customer feedback.',
    deliverables: [
      'Responsive custom website tailored to your storefront, menu, or service catalog.',
      'Built-in automated review link & QR capture flow integrated into the site.',
      'SEO essentials, click-to-call / map links, and blazing-fast deployment on Vercel.',
    ],
    note: 'Built cleanly with React, Next.js, Tailwind, and Prisma/PostgreSQL where dynamic content is needed.',
    tags: ['Web', 'Web Apps', 'Reviews & QR'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Prisma', 'PostgreSQL'],
    artKind: 'stage-site',
  },
  {
    id: 'stage-03',
    stageLabel: 'STAGE 03 · CUSTOM WEB APPS',
    price: 'Custom Quote',
    featured: false,
    cutCode: 'SEQ-01_SC-05_CUT-24',
    headline: 'Interactive websites, web apps, AI film & visuals',
    desc: 'Full-stack web applications, mobile-ready tools, and bespoke AI film & visual experiences engineered end-to-end under Gunsetsu.',
    deliverables: [
      'Custom web applications with FastAPI, Django, Next.js, PostgreSQL, Redis, and Docker.',
      'Interactive web motion & 60fps UI choreography built with Framer Motion & modern CSS.',
      'AI-assisted film direction, generative visuals, and rapid prototyping workflows.',
    ],
    note: 'Scoped directly with Lizandro V. Mamusog — reach out via email or phone for a tailored build sheet.',
    tags: ['Web', 'Web Apps', 'AI Film', 'AI Visuals', 'Mobile'],
    stack: ['Python', 'FastAPI', 'Django', 'Next.js', 'Docker', 'Claude', 'Gemini'],
    artKind: 'stage-apps',
  },
]

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'expedito-house-3d',
    cutCode: 'SEQ-02_CUT-01',
    category: 'Web Application / 3D Experience',
    title: 'Expedito House 3D Architectural Tour',
    description:
      'Result: an interactive 3D house tour web application built for a site in Catalunan Grande, Davao City.',
    liveUrl: 'https://vanz-house-tour-git-main-vanzjohnson01-gmailcoms-projects.vercel.app/',
    liveLabel: 'Launch Live 3D Tour',
    serviceOption: 'Custom Web App / AI Film & Visuals',
    stack: ['React', 'Next.js', 'Three.js', 'TypeScript', '60fps WebGL'],
    artKind: 'expedito-3d',
  },
  {
    id: 'local-shop-review-kit',
    cutCode: 'SEQ-02_CUT-02',
    category: 'Automated Review Tools / QR',
    title: 'Local Shop Review & QR Booster Kit',
    description:
      'Result: direct customer review links and print-ready counter QR standees helping local shops capture ratings in seconds.',
    serviceOption: 'Review & QR Booster Kit ($19 / ₱1,200)',
    stack: ['Next.js', 'TypeScript', 'Print QR', 'Mobile-First', 'Vercel'],
    artKind: 'review-qr',
  },
  {
    id: 'davao-storefront-web',
    cutCode: 'SEQ-02_CUT-03',
    category: 'Custom Website',
    title: 'Local Shop Storefront + Review Flow',
    description:
      'Result: a responsive local business website paired with automated review links, click-to-call, and scannable QR codes.',
    serviceOption: 'Local Shop Website + Reviews ($55 / ₱3,500)',
    stack: ['Next.js', 'React', 'Tailwind', 'SEO', 'Cloudflare Pages'],
    artKind: 'shop-site',
  },
  {
    id: 'gunsetsu-motion-app',
    cutCode: 'SEQ-02_CUT-04',
    category: 'Web Application / Interactive UI',
    title: 'Gunsetsu 90s Rough Layout Engine',
    description:
      'Result: a 60fps interactive web experience featuring multi-plane CSS 3D parallax, storyboard modals, and live SVG animation.',
    serviceOption: 'Custom Web App / AI Film & Visuals',
    stack: ['React', 'TypeScript', 'CSS 3D', 'SVG Motion', 'Cloudflare Workers'],
    artKind: 'motion-studio',
  },
]

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'custom-websites',
    icon: 'globe',
    title: 'Custom Websites',
    description:
      'Modern, responsive websites designed to showcase your business clearly and turn visitors into customers.',
  },
  {
    id: 'custom-web-apps',
    icon: 'layers',
    title: 'Custom Web Applications',
    description:
      'Tailored web apps built with React, Next.js, TypeScript, and modern backends to solve real operational needs.',
  },
  {
    id: 'automated-review-links',
    icon: 'star',
    title: 'Automated Review Links',
    description:
      'Direct, frictionless customer review links that make it easy for happy clients to leave ratings in seconds.',
  },
  {
    id: 'qr-code-solutions',
    icon: 'qr',
    title: 'QR Code Solutions',
    description:
      'Custom-branded, scannable QR codes for counters, menus, flyers, and packaging that connect offline customers straight to your site or review page.',
  },
  {
    id: 'interactive-3d-web',
    icon: 'box',
    title: 'Interactive 3D Web Experiences',
    description:
      'Smooth, 60fps 3D motion animations and interactive virtual tours that make your brand stand out online.',
  },
  {
    id: 'deployment-hosting',
    icon: 'cloud',
    title: 'Deployment & Hosting Setup',
    description:
      'Clean, reliable hosting setup using Vercel, Render, or Cloudflare Pages/Workers so your site stays fast and live.',
  },
]

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'review-qr-kit',
    name: 'Review & QR Booster Kit',
    priceMain: 'From $19',
    priceSub: '(≈ ₱1,200 one-time)',
    serviceOption: 'Review & QR Booster Kit ($19 / ₱1,200)',
  },
  {
    id: 'local-shop-website',
    name: 'Local Shop Website + Reviews',
    priceMain: 'From $55',
    priceSub: '(≈ ₱3,500 one-time)',
    serviceOption: 'Local Shop Website + Reviews ($55 / ₱3,500)',
  },
  {
    id: 'custom-web-apps',
    name: 'Custom Web Apps / AI Film & Visuals',
    priceMain: 'Custom Quote',
    serviceOption: 'Custom Web App / AI Film & Visuals',
  },
]

export const QUOTE_CHECKLIST = [
  {
    lead: 'The service you need',
    detail:
      'Review & QR Booster Kit, Local Shop Website + Reviews, or a Custom Web App / AI Film & Visuals.',
  },
  {
    lead: 'Your business details',
    detail:
      'your shop or brand name, what you offer, and any existing links, logo, or references.',
  },
  {
    lead: 'Your target deadline',
    detail: 'let me know when you want your site or QR kit live.',
  },
] as const

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How many revisions do I get?',
    answer:
      'Up to 2 free revision rounds on every project. Extra rounds can be arranged before work starts.',
  },
  {
    question: 'What files will I receive?',
    answer:
      'Your live deployed website or web app link, direct automated review link, and high-resolution QR code files ready for print or digital use.',
  },
  {
    question: 'How do I pay and get started?',
    answer:
      "Message me with your project details. I'll confirm the scope, price, deliverables, and payment schedule via GCash before work starts.",
  },
]

export const SERVICE_SELECT_OPTIONS = [
  'Review & QR Booster Kit ($19 / ₱1,200)',
  'Local Shop Website + Reviews ($55 / ₱3,500)',
  'Custom Web App / AI Film & Visuals',
  'Other / Not Sure Yet',
] as const

export function filterStages(tag: string): PortfolioStage[] {
  if (tag === FILTER_ALL) return STAGES
  return STAGES.filter((stage) => stage.tags.includes(tag))
}
