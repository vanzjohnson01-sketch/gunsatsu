export type StageArtKind = 'stage-qr' | 'stage-site' | 'stage-apps'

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
    price: '₱1,200',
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
    price: '₱3,500',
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

export function filterStages(tag: string): PortfolioStage[] {
  if (tag === FILTER_ALL) return STAGES
  return STAGES.filter((stage) => stage.tags.includes(tag))
}
