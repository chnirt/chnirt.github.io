export const EMAIL = 'trinhchinchin@gmail.com'

export const profile = {
  name: 'Chin Trịnh',
  shortName: 'Chin',
  handle: 'chnirt',
  xHandle: 'trinhchinchin',
  role: 'Software Engineer',
  avatar: '/avatar.jpg',
  company: {
    name: 'Groove',
    href: 'https://groovetechnology.com/',
    mark: 'G',
    /** assets/company/{favicon}.png — npm run favicons */
    favicon: 'groove',
  },
  location: 'Ho Chi Minh City, Vietnam',
  flag: '🇻🇳',
  github: 'https://github.com/chnirt',
  linkedin: 'https://www.linkedin.com/in/chnirt',
  x: 'https://x.com/trinhchinchin',
  est: '1994',
  bioBefore: "Hey, I'm Chin a software engineer at",
  bioAfter:
    'based in Ho Chi Minh City where I spend my time shipping web & mobile products end-to-end.',
  /** PERSONAL blurb — side projects + freelance, not a resume dump. */
  personal:
    'Outside Groove I still build — mobile apps, browser extensions, and personal web apps, plus freelance when the brief fits. I also keep NestJS references open-source.',
}

export const experience = [
  {
    when: 'Apr 2021 — Present',
    title: 'Software engineer',
    at: 'Groove',
    mark: 'G',
    color: '#111111',
    href: 'https://groovetechnology.com/',
    favicon: 'groove',
    body: 'Led React Native & web delivery for Moorr, Market Plus, GHomeHR, uWorkin, and Xsights — architecture through CI/CD and mentoring.',
  },
  {
    when: 'Mar — May 2021',
    title: 'Software engineer',
    at: 'Viet Money',
    mark: 'V',
    color: '#e11d48',
    href: 'https://vietmoney.vn/',
    favicon: 'vietmoney',
    body: 'Integrated MoMo, VNPay, Zalo login, and QR auth; shipped rewards UI for a consumer fintech app.',
  },
  {
    when: 'Jun 2020 — Jan 2021',
    title: 'Software engineer',
    at: 'UrbanOS',
    mark: 'U',
    color: '#2563eb',
    href: 'https://www.linkedin.com/company/urbanos-b4-sala/posts/',
    favicon: 'urbanos',
    body: 'Built cross-platform React Native features and hardened production release paths for early product iterations.',
  },
] as const

export const testimonials = [
  {
    quote:
      'Chin set a clear bar for React Native on Moorr — solid architecture, release discipline, and mentoring that helped the mobile squad ship faster without cutting quality.',
    who: 'Son Tran',
    role: 'React Native Developer at Groove Technology',
    href: 'https://www.linkedin.com/in/tdson2112/',
    avatar: '/testimonials/son.jpg',
    coreImageId: 'ZtmCbG5FTHPU9tuAYiNTafw5Nw',
  },
  {
    quote:
      'Across web delivery at Groove, Chin owned the hard frontend problems and kept React/Next.js work moving. Cross-team handoffs with him were always clear and low-drama.',
    who: 'Khoa Le',
    role: 'Senior Full-stack Developer at Groove Technology',
    href: 'https://www.linkedin.com/in/lnanhkhoa/',
    avatar: '/testimonials/khoa.jpg',
    coreImageId: '04HQrYBnxisyNool48jtnDpfw',
  },
  {
    quote:
      'Chin led by example on our React Native projects — clean architecture, strong CI/CD habits, and always ready to unblock teammates when production got noisy.',
    who: 'Lộc Lê',
    role: 'Mobile Developer at Groove Technology',
    href: 'https://www.linkedin.com/in/lnqdloc/',
    avatar: '/testimonials/loc.jpg',
    coreImageId: '2XcFKHX9fM5KzXFZEk0ozsTZFA',
  },
] as const

/** STACK — curated skills. Desktop: Stack Logos (static); mobile: Logos w/Ticker (Core JS loop). */
export const stack = [
  { label: 'TypeScript', icon: 'typescript', href: 'https://www.typescriptlang.org/' },
  { label: 'React', icon: 'react', href: 'https://react.dev/' },
  { label: 'Expo', icon: 'expo', href: 'https://expo.dev/' },
  { label: 'Next.js', icon: 'nextjs', href: 'https://nextjs.org/' },
  { label: 'Node.js', icon: 'nodejs', href: 'https://nodejs.org/' },
  { label: 'NestJS', icon: 'nestjs', href: 'https://nestjs.com/' },
  { label: 'GraphQL', icon: 'graphql', href: 'https://graphql.org/' },
  { label: 'PostgreSQL', icon: 'postgresql', href: 'https://www.postgresql.org/' },
  { label: 'Vercel', icon: 'vercel', href: 'https://vercel.com/' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/chnirt' },
] as const

/** VENTURES — client products from resume (Groove delivery). */
export const ventures = [
  {
    name: 'Moorr',
    desc: 'Money, Property & Lifestyle · moorr.com.au',
    href: 'https://www.moorr.com.au/',
    mark: 'M',
    color: '#111111',
    favicon: 'moorr',
  },
  {
    name: 'Market Plus',
    desc: 'Analytics & marketplace · marketbaseplus.com',
    href: 'https://www.marketbaseplus.com/',
    mark: 'P',
    color: '#2563eb',
    favicon: 'marketplus',
  },
  {
    name: 'GHomeHR',
    desc: 'HR platform · ghomehr.groovetechnology.com',
    href: 'https://ghomehr.groovetechnology.com/',
    mark: 'G',
    color: '#111111',
    favicon: 'groove',
  },
] as const

/**
 * WRITING — 5 Core slots. Prefer real links (OSS guides / shipped product).
 * Order matches Core rows top → bottom.
 */
export const posts = [
  {
    date: '07/09/19',
    title: 'NestJS GraphQL best-practice · 1.3k★',
    href: 'https://github.com/chnirt/nestjs-graphql-best-practice',
    mins: '15 m',
  },
  {
    date: '06/11/19',
    title: 'NestJS REST best-practice · 267★',
    href: 'https://github.com/chnirt/nestjs-restful-best-practice',
    mins: '10 m',
  },
  {
    date: '15/01/20',
    title: 'React Native best-practice · 62★',
    href: 'https://github.com/chnirt/reactnative-best-practice',
    mins: '10 m',
  },
  {
    date: '16/03/25',
    title: 'ChinChin Booth — free online photo booth',
    href: 'https://chinchinbooth.online/',
    mins: '2 m',
  },
  {
    date: 'now',
    title: 'Open to remote roles',
    href: 'https://www.linkedin.com/in/chnirt',
    mins: '1 m',
  },
] as const

/**
 * WORK fan motion — mirrors Core Interactive (±4° fan, hover lift).
 * Used by patch-from-site.ts when Framer script_main is stripped.
 */
export const workMotion = {
  fanAngles: [4, -4, 4, -4] as const,
  /** Core scales the card wrapper ~1.01 on hover (not the rotated card). */
  hoverScale: 1.01,
  /** Core squeezes wrapper slightly while dragging. */
  dragScale: 0.979,
  dragTilt: 0.025,
  springPull: 0.2,
  springDrag: 0.68,
} as const

/** Featured work — screenshots live in assets/work/ and map onto Core frames. */
export const projects = [
  {
    name: 'Moorr',
    subtitle: 'Lifestyle by Design',
    meta: 'React Native · web',
    href: 'https://www.moorr.com.au/',
    image: '/work/moorr.png',
    coreImageId: '9VHZ8jgTgk6lEhFyYqjUUZI3LM',
  },
  {
    name: 'Essence Vietnam',
    subtitle: 'Sự kiện · Trải nghiệm · Sản xuất',
    meta: 'Next.js · Sanity',
    href: 'https://www.essence-vietnam.vn/',
    image: '/work/essence.png',
    coreImageId: 'PLKIrfsnBwkAnMJX7T9NvpOsoY',
  },
  {
    name: 'ChinChin Booth',
    subtitle: 'Free online photo booth',
    meta: 'Next.js',
    href: 'https://chinchinbooth.online/',
    image: '/work/chinchinbooth.png',
    coreImageId: 'KJ7vWEpc05qjaznN7nLPAG64eM',
  },
  {
    name: 'listenw.me',
    subtitle: 'Listen to YouTube, SoundCloud, and TikTok',
    meta: 'Web player',
    href: 'https://listenw.me/',
    image: '/work/listenw.png',
    coreImageId: 'hx51NQhCDU2Wt1rUxbdt4FUDc',
  },
] as const

/** PERSONAL highlight card (Core “now playing” slot) + photo strip. */
export const personalHighlight = {
  title: 'cya-dist',
  subtitle: 'Clean Your Ads — public installs & rule packs',
  note: 'Latest side project',
  href: 'https://github.com/chnirt/cya-dist',
  cta: 'View on GitHub',
  cover: '/personal/cover.png',
  caption: 'Side projects from HCMC',
  moreLabel: 'See more on GitHub',
  moreHref: 'https://github.com/chnirt',
}

/** Portrait tiles — replace Core Leica stock. */
export const personalPhotos = [
  {
    src: '/personal/chin.jpg',
    coreId: 'VYj2at57uppolmNLt5PN7Szcws',
    alt: 'Chin Trịnh',
  },
  {
    src: '/personal/cya-dist.png',
    coreId: 'ULW0uwiLT6byIUaEEBrZdmsNM',
    alt: 'cya-dist side project',
  },
  {
    src: '/personal/booth.png',
    coreId: 'pEwg1gLjsd5OZWACs9rZLah884s',
    alt: 'ChinChin Booth experiment',
  },
  {
    src: '/personal/listenw.png',
    coreId: 'DzrtjhyB0iGiRvl4hYTIslk',
    alt: 'listenw.me experiment',
  },
] as const
