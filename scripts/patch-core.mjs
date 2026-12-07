import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = join(root, 'sites', 'index.html')
const outDir = join(root, 'patched')
const outFile = join(outDir, 'index.html')

const AVATAR = 'https://avatars.githubusercontent.com/u/35022967?v=4'
const OLD_AVATAR = 'https://framerusercontent.com/images/HlR3damh8kKyI7i14lkzWGxts.png'

/**
 * Exact Framer Core HTML + verified profile facts only.
 * No invented employers, quotes, or side projects.
 */
const replacements = [
  ['Core – Personal Site Template', 'Chin — Software Engineer'],
  [
    'Core is a simple and minimal Framer website template designed for personal sites and portfolios. Perfect for designers, freelancers, and creators looking for a minimal, no-fuss online presence.',
    'Chin Trịnh — Senior React Native &amp; Full-Stack Engineer. Shipping web and mobile products from Ho Chi Minh City.',
  ],
  ['EST. 1997', 'EST. 2018'],
  ['Jacob Vos', 'Chin Trịnh'],
  ['Design Engineer', 'Software Engineer'],
  ["Hey, I'm Jacob a design engineer at", "Hey, I'm Chin a software engineer at"],
  [
    'where I spend my time crafting interfaces for the web.',
    'where I spend my time shipping web &amp; mobile products end-to-end.',
  ],
  ['Lagos, Portugal', 'Ho Chi Minh City'],
  ['hi@jacobvos.com', 'chin@chnirt.dev'],
  ['@jacob', '@chnirt'],
  ['@jv', '@chnirt'],
  ['/in/jacobvos', '/in/chnirt'],

  // Experience (same slots as Core)
  [
    'Designed a real-time waitlist and dashboard for monitoring sign ups with live updates, reducing latency by 15%',
    'Led React Native &amp; web delivery for Moorr, Market Plus, GHomeHR, uWorkin, and Xsights — architecture through CI/CD and mentoring.',
  ],
  [
    'Designed and built an admin panel for enterprise clients, scaling to support over 500 active users per instance.',
    'Integrated MoMo, VNPay, Zalo login, and QR auth; shipped rewards UI for a consumer fintech app.',
  ],
  [
    'Developed the user interface for a crypto payment gateway, ensuring compliance with global accessibility standards.',
    'Built cross-platform React Native features and hardened production release paths for early product iterations.',
  ],
  ['2024 — NOW', '2021 — NOW'],
  ['2017 — 2020', '2020 — 2021'],
  ['Software engineer at', 'Software engineer'],
  ['Design engineer', 'Software engineer'],

  // Company chips in experience / bio (order matters)
  ['Lead Engineer at Wait', 'Available on request'],
  ['UX Researcher at Theta', 'Available on request'],
  ['Product Designer at Omega', 'Available on request'],
  ['Designer at Omega', 'Available on request'],
  ['>Wait<', '>Groove<'],
  ['>Omega<', '>Viet Money<'],
  ['>Theta<', '>UrbanOS<'],

  // Testimonials: keep cards, no fake peer names
  [
    '“Collaborating with Jacob on the React-based design system was a game-changer for our team. His attention to detail ensured a smooth rollout that saved us countless hours.”',
    '“References available on request — happy to intro past teammates from Groove delivery.”',
  ],
  [
    '“Jacob doesn’t just design solutions—he builds experiences that users genuinely enjoy. His work on the multi-tenant admin panel set a new standard for our products.”',
    '“Open to sharing architecture walkthroughs for Moorr, Market Plus, and Xsights on a call.”',
  ],
  [
    '“Working with Jacob on the crypto payment gateway was a privilege. His ability to maintain accessibility compliance while delivering a sleek interface is unmatched.”',
    '“Public NestJS references on github.com/chnirt — GraphQL 1.3k★ and REST 267★.”',
  ],
  ['Evelyn Brooks', 'Reference'],
  ['David Smith', 'Reference'],
  ['Samuel Jackson', 'Reference'],
  ['Samuel Davis', 'Reference'],

  // Ventures (avoid touching footer "by CMD Supply")
  ['>CMD Supply<', '>nestjs-graphql-best-practice<'],
  ['Framer Template Store', 'NestJS + GraphQL · 1.3k ★'],
  ['>Best Websites<', '>nestjs-restful-best-practice<'],
  ['Website Directory', 'NestJS REST · 267 ★'],
  ['>Great Fonts<', '>github.com/chnirt<'],
  ['Font Directory', '193 public repositories'],

  // Writing
  ['How to think like both a designer &amp; engineer', 'NestJS GraphQL best-practice walkthrough'],
  ['How to think like both a designer & engineer', 'NestJS GraphQL best-practice walkthrough'],
  ['UI Performance', 'E2EE with Next.js — AES + RSA'],
  ['How AI is changing my workflow', 'chinchinbooth — Next.js photo booth'],
  ['Design tokens 101', 'NestJS REST best-practice'],
  ['Hello world', 'Open to remote roles'],

  // Personal
  [
    'In my spare time, I enjoy listening to music and taking photos with my Leica M6',
    'In my spare time, I open-source NestJS references and ship small Next.js experiments.',
  ],
  ['Luna', 'nestjs-graphql-best-practice'],
  ['Pascal Schumacher, Echo Collective', 'TypeScript · NestJS · GraphQL'],
  ['Most replayed this month', 'Most starred public repo'],
  ['Listen on Spotify', 'View on GitHub'],
  ['Shot with Leica M6', 'Shipped from HCMC'],
  ['See more on IG', 'See more on GitHub'],
]

let html = readFileSync(source, 'utf8')
html = html.split(OLD_AVATAR).join(AVATAR)

const missing = []
for (const [from, to] of replacements) {
  if (!html.includes(from)) {
    missing.push(from.slice(0, 80))
    continue
  }
  html = html.split(from).join(to)
}

// Remaining plain "Jacob" in body copy only (not already replaced)
html = html.replaceAll("Jacob doesn't", "Chin doesn't")
html = html.replaceAll('Jacob on', 'Chin on')
html = html.replaceAll('with Jacob', 'with Chin')
html = html.replaceAll('Jacob ', 'Chin ')

mkdirSync(outDir, { recursive: true })
writeFileSync(outFile, html)
try {
  copyFileSync(join(root, 'sites', 'core.framer.media', 'robots.txt'), join(outDir, 'robots.txt'))
} catch {
  // optional
}

if (missing.length) {
  console.warn('Missing strings (layout may still be fine):')
  for (const item of missing) console.warn(' -', item)
}

console.log(`Patched exact Core HTML → ${outFile}`)
