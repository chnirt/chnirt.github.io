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
  personal:
    'In my spare time, I open-source NestJS references and ship small Next.js experiments.',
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
      'References available on request — happy to intro past teammates from Groove delivery.',
    who: 'Reference',
    role: 'Available on request',
    avatar: 'https://avatars.githubusercontent.com/u/35022967?v=4',
  },
  {
    quote: 'Open to sharing architecture walkthroughs for Moorr, Market Plus, and Xsights on a call.',
    who: 'Reference',
    role: 'Available on request',
    avatar: 'https://avatars.githubusercontent.com/u/35022967?v=4',
  },
  {
    quote: 'Public NestJS references on github.com/chnirt — GraphQL 1.3k★ and REST 267★.',
    who: 'Reference',
    role: 'Available on request',
    avatar: 'https://avatars.githubusercontent.com/u/35022967?v=4',
  },
] as const

/** STACK ticker — icons in assets/stack/, links match each tech. */
export const stack = [
  { label: 'TypeScript', icon: 'typescript', href: 'https://www.typescriptlang.org/' },
  { label: 'JavaScript', icon: 'javascript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { label: 'React', icon: 'react', href: 'https://react.dev/' },
  { label: 'Expo', icon: 'expo', href: 'https://expo.dev/' },
  { label: 'Next.js', icon: 'nextjs', href: 'https://nextjs.org/' },
  { label: 'Redux', icon: 'redux', href: 'https://redux.js.org/' },
  { label: 'Node.js', icon: 'nodejs', href: 'https://nodejs.org/' },
  { label: 'NestJS', icon: 'nestjs', href: 'https://nestjs.com/' },
  { label: 'GraphQL', icon: 'graphql', href: 'https://graphql.org/' },
  { label: 'PostgreSQL', icon: 'postgresql', href: 'https://www.postgresql.org/' },
  { label: 'MongoDB', icon: 'mongodb', href: 'https://www.mongodb.com/' },
  { label: 'Firebase', icon: 'firebase', href: 'https://firebase.google.com/' },
  { label: 'Docker', icon: 'docker', href: 'https://www.docker.com/' },
  { label: 'AWS', icon: 'aws', href: 'https://aws.amazon.com/' },
  { label: 'Vercel', icon: 'vercel', href: 'https://vercel.com/' },
  { label: 'Tailwind CSS', icon: 'tailwindcss', href: 'https://tailwindcss.com/' },
  { label: 'Stripe', icon: 'stripe', href: 'https://stripe.com/' },
  { label: 'Sentry', icon: 'sentry', href: 'https://sentry.io/' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/chnirt' },
] as const

export const ventures = [
  {
    name: 'Moorr',
    desc: 'Lifestyle by Design · moorr.com.au',
    href: 'https://www.moorr.com.au/',
    mark: 'M',
    color: '#111111',
  },
  {
    name: 'ChinChin Booth',
    desc: 'Free online photo booth',
    href: 'https://chinchinbooth.online/',
    mark: 'C',
    color: '#e11d48',
  },
  {
    name: 'listenw.me',
    desc: 'YouTube · SoundCloud · TikTok player',
    href: 'https://listenw.me/',
    mark: 'L',
    color: '#2563eb',
  },
] as const

export const posts = [
  {
    date: '27/05/25',
    title: 'E2EE with Next.js — AES + RSA',
    href: 'https://www.linkedin.com/in/chnirt',
    mins: '3 m',
  },
  {
    date: '01/04/25',
    title: 'chinchinbooth — Next.js photo booth',
    href: 'https://chinchinbooth.online/',
    mins: '2 m',
  },
  {
    date: 'guide',
    title: 'NestJS GraphQL best-practice walkthrough',
    href: 'https://github.com/chnirt/nestjs-graphql-best-practice',
    mins: '8 m',
  },
  {
    date: 'guide',
    title: 'NestJS REST best-practice',
    href: 'https://github.com/chnirt/nestjs-restful-best-practice',
    mins: '6 m',
  },
  {
    date: 'now',
    title: 'Open to remote roles',
    href: 'https://github.com/chnirt',
    mins: '1 m',
  },
] as const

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
    name: 'ChinChin Booth',
    subtitle: 'Free online photo booth',
    meta: 'Next.js',
    href: 'https://chinchinbooth.online/',
    image: '/work/chinchinbooth.png',
    coreImageId: 'PLKIrfsnBwkAnMJX7T9NvpOsoY',
  },
  {
    name: 'listenw.me',
    subtitle: 'Listen to YouTube, SoundCloud, and TikTok',
    meta: 'Web player',
    href: 'https://listenw.me/',
    image: '/work/listenw.png',
    coreImageId: 'KJ7vWEpc05qjaznN7nLPAG64eM',
  },
  {
    name: 'cya-dist',
    subtitle: 'Clean Your Ads — installs & rule packs',
    meta: 'GitHub',
    href: 'https://github.com/chnirt/cya-dist',
    image: '/work/cya-dist.png',
    coreImageId: 'hx51NQhCDU2Wt1rUxbdt4FUDc',
  },
] as const

export const personalHighlight = {
  title: 'cya-dist',
  subtitle: 'Clean Your Ads — public installs & rule packs',
  note: 'Featured on GitHub',
  href: 'https://github.com/chnirt/cya-dist',
  cta: 'View on GitHub',
}
