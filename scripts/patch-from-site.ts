import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  EMAIL,
  experience,
  personalHighlight,
  personalPhotos,
  posts,
  profile,
  projects,
  stack,
  testimonials,
  ventures,
  workMotion,
} from '../src/data/site.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = join(root, 'sites', 'index.html')
const outDir = join(root, 'patched')
const outFile = join(outDir, 'index.html')

const SITE_URL = 'https://chnirt.github.io/'
const SHARE_IMAGE = new URL('/site-media/share-preview.jpg', SITE_URL).href
const OLD_AVATAR = 'https://framerusercontent.com/images/HlR3damh8kKyI7i14lkzWGxts.png'

function faviconDataUri(name: string) {
  // Prefer SVG when present (crisp at 20×20 / retina).
  const svgFile = join(root, 'assets', 'company', `${name}.svg`)
  if (existsSync(svgFile)) {
    const svg = readFileSync(svgFile, 'utf8').replace(/\s+/g, ' ').trim()
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
  }
  const file = join(root, 'assets', 'company', `${name}.png`)
  const buf = readFileSync(file)
  const mime =
    buf[0] === 0xff && buf[1] === 0xd8
      ? 'image/jpeg'
      : buf[0] === 0x89
        ? 'image/png'
        : 'image/png'
  return `data:${mime};base64,${buf.toString('base64')}`
}

function stackIconDataUri(name: string) {
  const svg = readFileSync(join(root, 'assets', 'stack', `${name}.svg`), 'utf8')
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}

function esc(text: string) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

const [exp0, exp1, exp2] = experience
const [t0, t1, t2] = testimonials
const [v0, v1, v2] = ventures
const [p0, p1, p2, p3, p4] = posts

const bioTail = profile.bioAfter.replace(/^based in Ho Chi Minh City\s*/, '')

/** Plain-text pairs applied both in SSR HTML and after Framer hydration. */
const textPairs: [string, string][] = [
  ['Core – Personal Site Template', `${profile.shortName} — ${profile.role}`],
  [
    'Core is a simple and minimal Framer website template designed for personal sites and portfolios. Perfect for designers, freelancers, and creators looking for a minimal, no-fuss online presence.',
    `${profile.name} — Senior React Native & Full-Stack Engineer. Shipping web and mobile products from ${profile.location}.`,
  ],
  ['EST. 1997', `EST. ${profile.est}`],
  ['Jacob Vos', profile.name],
  ['Design Engineer', profile.role],
  ["Hey, I'm Jacob a design engineer at", profile.bioBefore],
  ['where I spend my time crafting interfaces for the web.', bioTail],
  [
    'where I specialize in crafting polished web interfaces with a strong focus on accessibility, web animation, and product design.',
    bioTail,
  ],
  ['Lagos, Portugal', profile.location],
  ['hi@jacobvos.com', EMAIL],
  ['@jacob', `@${profile.xHandle}`],
  ['@jv', `@${profile.handle}`],
  ['/in/jacobvos', `/in/${profile.handle}`],
  [
    'Designed a real-time waitlist and dashboard for monitoring sign ups with live updates, reducing latency by 15%',
    exp0.body,
  ],
  [
    'Designed and built an admin panel for enterprise clients, scaling to support over 500 active users per instance.',
    exp1.body,
  ],
  [
    'Developed the user interface for a crypto payment gateway, ensuring compliance with global accessibility standards.',
    exp2.body,
  ],
  // Experience dates are applied sequentially below (Core reuses "2024 — NOW" twice).
  ['2017 — 2020', exp2.when],
  ['Software engineer at', exp2.title],
  ['Design engineer', exp0.title],
  ['Lead Engineer at Wait', t0.role],
  ['UX Researcher at Theta', t1.role],
  ['Product Designer at Omega', t2.role],
  ['Designer at Omega', t2.role],
  [
    '“Collaborating with Jacob on the React-based design system was a game-changer for our team. His attention to detail ensured a smooth rollout that saved us countless hours.”',
    `“${t0.quote}”`,
  ],
  [
    '“Jacob doesn’t just design solutions—he builds experiences that users genuinely enjoy. His work on the multi-tenant admin panel set a new standard for our products.”',
    `“${t1.quote}”`,
  ],
  [
    '“Working with Jacob on the crypto payment gateway was a privilege. His ability to maintain accessibility compliance while delivering a sleek interface is unmatched.”',
    `“${t2.quote}”`,
  ],
  ['Evelyn Brooks', t0.who],
  ['David Smith', t1.who],
  ['Samuel Jackson', t2.who],
  ['Samuel Davis', t2.who],
  // Footer credit (before venture "CMD Supply" → Moorr rewrite)
  ['© 2025 Core', `© ${new Date().getFullYear()} Chin`],
  ['© 2026 Core', `© ${new Date().getFullYear()} Chin`],
  ['by CMD Supply ⌘', `by ${profile.shortName} ⌘`],
  ['CMD Supply', v0.name],
  ['Framer Template Store', v0.desc],
  ['Best Websites', v1.name],
  ['Website Directory', v1.desc],
  ['Great Fonts', v2.name],
  ['Font Directory', v2.desc],
  // Writing (Core order top → bottom)
  ['How to think like both a designer & engineer', p0.title],
  ['UI Performance', p1.title],
  ['How AI is changing my workflow', p2.title],
  ['Design tokens 101', p3.title],
  ['Hello world', p4.title],
  ['21/02/25', p0.date],
  ['16/02/25', p1.date],
  ['12/02/25', p2.date],
  ['11/01/25', p3.date],
  ['01/01/25', p4.date],
  [
    'In my spare time, I enjoy listening to music and taking photos with my Leica M6',
    profile.personal,
  ],
  ['Luna', personalHighlight.title],
  ['Pascal Schumacher, Echo Collective', personalHighlight.subtitle],
  ['Most replayed this month', personalHighlight.note],
  ['Listen on Spotify', personalHighlight.cta],
  ['Shot with Leica M6', personalHighlight.caption],
  ['See more on IG', personalHighlight.moreLabel],
  ['Vintage Car Under Palm Trees', personalPhotos[0].alt],
  ['Coastal Scene with Boats', personalPhotos[1].alt],
  ['Outdoor Café Seating in a Sunlit Alley', personalPhotos[2].alt],
  ['Urban Street Fashion Portrait', personalPhotos[3].alt],
  // company / experience labels (after longer Wait phrases)
  ['Wait', exp0.at],
  ['Omega', exp1.at],
  ['Theta', exp2.at],
]

/** Substring-safe (long / unique) href rewrites. */
const hrefPairs: [string, string][] = [
  ['https://wait.framer.media', profile.company.href],
  ['https://www.instagram.com', profile.github],
  [
    'https://open.spotify.com/track/6puUkEITXIjwzbjxUVq2LU?si=81a768daedae42ba',
    personalHighlight.href,
  ],
  ['https://x.com/justinmfarrugia', profile.x],
  ['https://www.cmd.supply/', profile.github],
  ['mailto:hi@jacobvos.com', `mailto:${EMAIL}`],
  ['./writing/how-to-think-like-both-a-designer-engineer', p0.href],
  ['./writing/ui-performance', p1.href],
  ['./writing/how-ai-is-changing-my-workflow', p2.href],
  ['./writing/design-tokens-101', p3.href],
  ['./writing/hello-world', p4.href],
  // Personal photos + highlight cover (Core Framer CDN → local)
  [
    'https://framerusercontent.com/images/tiF4jpJ5l6zEQ9TII0BCNHaQZs.png',
    personalHighlight.cover,
  ],
  ...personalPhotos.map(
    (p) =>
      [
        `https://framerusercontent.com/images/${p.coreId}.png`,
        p.src,
      ] as [string, string],
  ),
]

/** Exact href="..." rewrites for short Core contact bases. */
const exactHrefs: [string, string][] = [
  ['https://github.com/', profile.github],
  ['https://www.linkedin.com/', profile.linkedin],
]

const attrPairs: [string, string][] = [
  [OLD_AVATAR, profile.avatar],
]

let html = readFileSync(source, 'utf8')
  .replace(/(<link rel="canonical" href=")[^"]+"/, `$1${SITE_URL}"`)
  .replace(/(<meta property="og:url" content=")[^"]+"/, `$1${SITE_URL}"`)
  .replace(/<link [^>]*rel="icon"[^>]*>/g, '')
  .replace(/<meta property="og:image" content="[^"]+">/, [
    `<meta property="og:image" content="${SHARE_IMAGE}">`,
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="Chin Trịnh — Software Engineer, with portrait">',
  ].join(''))
  .replace(/(<meta name="twitter:image" content=")[^"]+"/, `$1${SHARE_IMAGE}"`)
  .replace('</head>', [
    '<link rel="icon" type="image/png" sizes="192x192" href="/site-media/icon-192.png">',
    '<link rel="apple-touch-icon" sizes="180x180" href="/site-media/apple-touch-icon.png">',
    '<link rel="manifest" href="/site-media/manifest.webmanifest">',
    '</head>',
  ].join(''))

// Self-host Core fonts (Inter / Inter Variable / Geist Mono / Fragment Mono).
{
  const mapFile = join(root, 'assets', 'fonts', 'map.json')
  if (existsSync(mapFile)) {
    const map = JSON.parse(readFileSync(mapFile, 'utf8')) as Record<string, string>
    // Longest URLs first so query-less bases don't partially clobber.
    for (const [from, to] of Object.entries(map).sort((a, b) => b[0].length - a[0].length)) {
      html = html.split(from).join(to)
    }
  }
}

// Portugal flag sprite → Vietnam flag (same symbol id / viewBox).
const portugalFlag = html.match(
  /<svg width="20" height="20" viewBox="0 0 20 20" fill="none" id="svg-1470417527_3301">[\s\S]*?<\/svg>/,
)?.[0]
if (portugalFlag) {
  const vietnamFlag = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" id="svg-1470417527_3301">
<path d="M20 14.9996C20 15.5889 19.7659 16.1542 19.3491 16.5709C18.9324 16.9877 18.3671 17.2218 17.7778 17.2218H2.22222C1.63285 17.2218 1.06762 16.9877 0.650874 16.5709C0.234126 16.1542 0 15.5889 0 14.9996V4.99957C0 4.4102 0.234126 3.84496 0.650874 3.42822C1.06762 3.01147 1.63285 2.77734 2.22222 2.77734H17.7778C18.3671 2.77734 18.9324 3.01147 19.3491 3.42822C19.7659 3.84496 20 4.4102 20 4.99957V14.9996Z" fill="#DA251D"/>
<path d="M10 5.9L11.236 9.02H14.5L11.882 10.96L13.118 14.08L10 12.14L6.882 14.08L8.118 10.96L5.5 9.02H8.764L10 5.9Z" fill="#FFFF00"/>
</svg>`
  html = html.split(portugalFlag).join(vietnamFlag)
}

// Browsers do NOT paint <image> inside SVG symbols referenced via <use>.
// Replace each <use href="#mark"> with a real <img> from fetched favicons.
const companyMarks: [string, string, string][] = [
  ['svg-1343829106_1920', faviconDataUri(profile.company.favicon), '#111111'],
  ['svg2028755512_567', faviconDataUri(exp1.favicon), '#ffffff'],
  ['svg1945026662_415', faviconDataUri(exp2.favicon), '#ffffff'],
]
for (const [id, src, bg] of companyMarks) {
  const img = `<img src="${src}" alt="" width="20" height="20" decoding="async" style="width:100%;height:100%;object-fit:contain;border-radius:5px;background:${bg};display:block;image-rendering:auto"/>`
  html = html
    .split(
      `<svg style="width:100%;height:100%;" viewBox="0 0 20 20"><use href="#${id}"/></svg>`,
    )
    .join(img)
}

// Venture list marks (Core Framer CDN → resume product favicons).
const ventureMarkUrls = [
  'https://framerusercontent.com/images/a3ayOXUIZ1w7qnSSmM8XrmLXE6Q.png?width=160&height=160',
  'https://framerusercontent.com/images/OpL4523kGk2RWhOI0ZHyqfWKA.svg?width=40&height=40',
  'https://framerusercontent.com/images/SBsM1kgGY1H5hq4xxjYvHFjM3f4.png?width=160&height=160',
]
for (let i = 0; i < ventureMarkUrls.length; i++) {
  const url = ventureMarkUrls[i]
  const src = faviconDataUri(ventures[i].favicon)
  html = html.split(url).join(src)
  html = html.split(url.replaceAll('&', '&amp;')).join(src)
}

// Personal caption icons: Core Leica + Instagram → code + GitHub.
{
  const maskUri = (svg: string) =>
    `data:image/svg+xml,${encodeURIComponent(svg)}`
  // Filled shapes — CSS masks need solid alpha (strokes render too thin).
  const codeSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="black" d="M8.7 5.3a1 1 0 0 1 0 1.4L4.4 11l4.3 4.3a1 1 0 1 1-1.4 1.4l-5-5a1 1 0 0 1 0-1.4l5-5a1 1 0 0 1 1.4 0zm6.6 0a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 1 1-1.4-1.4l4.3-4.3-4.3-4.3a1 1 0 0 1 0-1.4z"/></svg>'
  const githubSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="black" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.7 7.7 0 018 3.58c.68 0 1.36.09 2 .26 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>'
  const swapDataUri = (snippet: string, svg: string) => {
    let from = 0
    while (true) {
      const hit = html.indexOf(snippet, from)
      if (hit < 0) break
      const urlStart = html.lastIndexOf('url("', hit)
      if (urlStart < 0 || hit - urlStart > 5000) {
        from = hit + 1
        continue
      }
      let i = urlStart + 5
      while (i < html.length) {
        if (html[i] === '\\') {
          i += 2
          continue
        }
        if (html[i] === '"') break
        i += 1
      }
      // Consume closing `"`, and the following `)` from url("…").
      let end = html[i] === '"' ? i + 1 : i
      if (html[end] === ')') end += 1
      html =
        html.slice(0, urlStart) + `url("${maskUri(svg)}")` + html.slice(end)
      from = urlStart + 32
    }
  }
  // Unique Core payloads (escaped + raw variants)
  swapDataUri('viewBox=\\"0 0 29 15\\"', codeSvg)
  swapDataUri('viewBox="0 0 29 15"', codeSvg)
  swapDataUri('15.948 4.722', githubSvg)
  swapDataUri('15.94 4.051 15.814 3.386', githubSvg)
  // cya-dist "View on GitHub" — Core still ships Instagram arcs + fill:var() (invisible in masks)
  swapDataUri('OcLL54AYR', githubSvg)
  swapDataUri('11.669 11.538', githubSvg)
  if (!html.includes('data-site-personal-icons="1"')) {
    html = html.replace(
      '</head>',
      `<style data-site-personal-icons="1">#personal .framer-xcmnfe,#personal .framer-gaq2qa,#personal .framer-XtAYF{width:16px!important;height:16px!important;opacity:.7;flex:none;background-color:var(--token-dc84b68b-ddd2-4ed0-8ba9-2bfc3673668d,#7e7e7e)}</style></head>`,
    )
  }
}

// STACK: desktop static row; mobile = Core "Logos w/Ticker" (×3 clone + JS px scroll; sites/ untouched).
{
  const li = (item: (typeof stack)[number], hidden: boolean) => {
    const src = stackIconDataUri(item.icon)
    const aria = hidden ? ' aria-hidden="true"' : ''
    return `<li style="width:40px;height:40px;flex-shrink:0"${aria}><a href="${item.href}" target="_blank" rel="noopener noreferrer" title="${esc(item.label)}" aria-label="${esc(item.label)}" tabindex="${hidden ? '-1' : '0'}" style="display:block;width:40px;height:40px"><img src="${src}" alt="${esc(item.label)}" width="40" height="40" decoding="async" style="width:100%;height:100%;object-fit:contain;display:block;padding:4px;box-sizing:border-box"/></a></li>`
  }
  const base = stack.map((item) => li(item, false)).join('')
  const clones = stack.map((item) => li(item, true)).join('')
  // Core hydrates to ~30 li (1 visible set + 2 aria-hidden sets).
  const itemsLoop = base + clones + clones
  const ulStatic = `<ul data-site-stack="1" style="display:flex;width:100%;height:100%;max-width:100%;max-height:100%;place-items:center;margin:0;padding:0;list-style-type:none;gap:min(3%, 20px);position:relative;flex-direction:row;flex-wrap:nowrap;justify-content:center">${base}</ul>`
  // Mirror Core ticker UL attrs (width 100%; JS drives translateX — not CSS % marquee).
  const ulLoop = `<ul data-site-stack="1" data-site-stack-loop="1" style="display:flex;width:100%;height:100%;max-width:100%;max-height:100%;place-items:center;margin:0;padding:0;list-style-type:none;gap:24px;position:relative;flex-direction:row;flex-wrap:nowrap;will-change:transform;transform:translateX(0px)">${itemsLoop}</ul>`
  const desktopRow = `<div class="framer-tq7zp6 hidden-erki3y" data-framer-name="Stack Logos" data-site-stack-desktop="1">${ulStatic}</div>`
  const stackSec = html.match(/id="stack"[\s\S]*?id="ventures"/)
  if (stackSec) {
    let sec = stackSec[0]
    // Default all lists to static, then upgrade mobile ticker slots (Logos w/Ticker).
    sec = sec.replace(/<ul\b[^>]*>[\s\S]*?<\/ul>/g, ulStatic)
    sec = sec.replace(
      /(<div class="framer-128elfv-container[^"]*"[^>]*>[\s\S]*?<section[^>]*>)([\s\S]*?)(<\/section>)/g,
      `$1${ulLoop}$3`,
    )
    sec = sec.replace(/opacity:0;-webkit-mask-image/g, 'opacity:1;-webkit-mask-image')
    sec = sec.replace(
      /<div class="framer-tq7zp6 hidden-erki3y" data-framer-name="Stack Logos">[\s\S]*?<\/div><\/div><\/div>/,
      desktopRow,
    )
    html = html.replace(stackSec[0], sec)
  }
}

// SSR first paint (before Framer hydrates)
for (const [from, to] of attrPairs) html = html.split(from).join(to)
for (const [from, to] of exactHrefs) {
  html = html.split(`href="${from}"`).join(`href="${to}"`)
}
for (const [from, to] of hrefPairs) html = html.split(from).join(to)
for (const [from, to] of textPairs) {
  html = html.split(from).join(to)
  const fromEsc = esc(from)
  const toEsc = esc(to)
  if (fromEsc !== from) html = html.split(fromEsc).join(toEsc)
}

// Core Experience reuses "2024 — NOW" for both Wait + Omega cards (in order).
{
  let i = 0
  html = html.replaceAll('2024 — NOW', () => {
    i += 1
    return i <= 2 ? exp0.when : exp1.when
  })
}

// Writing read times: Core ships "0 m" for every row (desktop + mobile duplicates).
{
  const mins = posts.map((p) => p.mins)
  let i = 0
  const writingStart = html.indexOf('id="writing"')
  const writingEnd = html.indexOf('data-framer-name="Personal"', writingStart)
  if (writingStart >= 0 && writingEnd > writingStart) {
    const head = html.slice(0, writingStart)
    let mid = html.slice(writingStart, writingEnd)
    const tail = html.slice(writingEnd)
    mid = mid.replaceAll('>0 m<', () => {
      const m = mins[i % mins.length]
      i += 1
      return `>${m}<`
    })
    html = head + mid + tail
  }
}

// Wire testimonial names to LinkedIn profiles (e.g. Lộc Lê → lnqdloc).
for (const t of testimonials) {
  if (!('href' in t) || !t.href) continue
  const who = esc(t.who)
  const href = t.href.replaceAll('&', '&amp;')
  html = html.split(`>${who}</p>`).join(
    `><a href="${href}" target="_blank" rel="noopener noreferrer">${who}</a></p>`,
  )
}

// Testimonials are all Groove — after textPairs (Omega→Viet Money, Theta→UrbanOS).
{
  const start = html.indexOf('id="testimonials"')
  const end = html.indexOf('id="stack"', start)
  if (start >= 0 && end > start) {
    let sec = html.slice(start, end)
    const grooveImg = `<img src="${faviconDataUri(profile.company.favicon)}" alt="" width="20" height="20" decoding="async" style="width:100%;height:100%;object-fit:contain;border-radius:5px;background:#111111;display:block;image-rendering:auto"/>`
    // All three cards are Groove teammates — force every 20×20 chip to the Groove mark.
    sec = sec.replace(
      /<img src="data:image\/(?:png|jpeg|svg\+xml)[^"]*" alt="" width="20" height="20"[^>]*>/g,
      grooveImg,
    )
    sec = sec.replaceAll('data-framer-name="Viet Money"', 'data-framer-name="Groove"')
    sec = sec.replaceAll('data-framer-name="UrbanOS"', 'data-framer-name="Groove"')
    sec = sec.replaceAll('framer-v-5ucl3x', 'framer-v-l3nw4z')
    sec = sec.replaceAll('framer-v-9fype', 'framer-v-l3nw4z')
    // Strip Framer text fade masks — hard clip only (no gradient fade)
    sec = sec.replace(
      /(-webkit-)?mask:linear-gradient\(270deg,[\s\S]*?\)\s*add;?/g,
      (_m, webkit) => `${webkit || ''}mask:none;`,
    )
    html = html.slice(0, start) + sec + html.slice(end)
  }
}

// Disable Framer client hydration — it replaces SSR with the Jacob demo and
// wipes Chin content. Interactions are polyfilled in data-site-links instead.
html = html.replace(
  /<script type="module"[^>]*data-framer-bundle="main"[^>]*><\/script>/g,
  '<!-- framer hydration disabled -->',
)
html = html.replace(
  /<script async src="https:\/\/events\.framer\.com\/script\?v=2"[^>]*><\/script>/g,
  '',
)
html = html.replace(
  /<link[^>]+framerusercontent\.com\/sites\/[^"']+\/script_main[^>]*>/g,
  '',
)

// Bottom nav icons — Framer only injects these SVG ids at hydrate time.
if (!html.includes('data-site-nav-icons="1"')) {
  const navIcons: Record<string, string> = {
    '3526418202':
      '<path d="M 0 18 L 0 14 C 0 12.895 0.895 12 2 12 L 14 12 C 15.105 12 16 12.895 16 14 L 16 18 M 12 4 C 12 6.209 10.209 8 8 8 C 5.791 8 4 6.209 4 4 C 4 1.791 5.791 0 8 0 C 10.209 0 12 1.791 12 4 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(4 3)"/>',
    '346143657':
      '<path d="M 3.984 3.516 L 4 3.5 M 7 3.516 L 7.016 3.5 M 10.016 3.516 L 10.032 3.5 M 2 16 L 18 16 C 19.105 16 20 15.105 20 14 L 20 2 C 20 0.895 19.105 0 18 0 L 2 0 C 0.895 0 0 0.895 0 2 L 0 14 C 0 15.105 0.895 16 2 16 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(2 4)"/>',
    '1813489691':
      '<path d="M 6 5 L 2 5 C 0.895 5 0 5.895 0 7 L 0 18 C 0 19.105 0.895 20 2 20 L 18 20 C 19.105 20 20 19.105 20 18 L 20 7 C 20 5.895 19.105 5 18 5 L 14 5 M 6 5 L 14 5 M 6 5 L 6 2 C 6 0.895 6.895 0 8 0 L 12 0 C 13.105 0 14 0.895 14 2 L 14 5 M 20 10 L 15 10 M 15 10 L 5 10 M 15 10 L 15 12 M 5 10 L 0 10 M 5 10 L 5 12" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(2 2)"/>',
    '1182788666':
      '<path d="M 0 2 L 0 17.793 C 0 18.238 0.539 18.461 0.854 18.146 L 4.707 14.293 C 4.895 14.105 5.149 14 5.414 14 L 16 14 C 17.105 14 18 13.105 18 12 L 18 2 C 18 0.895 17.105 0 16 0 L 2 0 C 0.895 0 0 0.895 0 2 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 3)"/>',
    '969614908':
      '<path d="M 20 9 L 10 14 L 0 9 M 20 13 L 10 18 L 0 13 M 0 5 L 10 0 L 20 5 L 10 10 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(2 3)"/>',
    '87938747':
      '<path d="M 0 1 C 0 0.448 0.448 0 1 0 L 6 0 C 6.552 0 7 0.448 7 1 L 7 6 C 7 6.552 6.552 7 6 7 L 1 7 C 0.448 7 0 6.552 0 6 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 3)"/><path d="M 0 1 C 0 0.448 0.448 0 1 0 L 6 0 C 6.552 0 7 0.448 7 1 L 7 6 C 7 6.552 6.552 7 6 7 L 1 7 C 0.448 7 0 6.552 0 6 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 14)"/><path d="M 0 1 C 0 0.448 0.448 0 1 0 L 6 0 C 6.552 0 7 0.448 7 1 L 7 6 C 7 6.552 6.552 7 6 7 L 1 7 C 0.448 7 0 6.552 0 6 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(14 3)"/><path d="M 0 1 C 0 0.448 0.448 0 1 0 L 6 0 C 6.552 0 7 0.448 7 1 L 7 6 C 7 6.552 6.552 7 6 7 L 1 7 C 0.448 7 0 6.552 0 6 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(14 14)"/>',
    '689952826':
      '<path d="M 9 17.097 L 18 17.097 M 13.52 0.617 L 0.993 13.124 L 0 17.097 L 3.973 16.104 L 16.5 3.597 C 17.323 2.774 17.323 1.44 16.5 0.617 C 15.677 -0.206 14.343 -0.206 13.52 0.617 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 3.903)"/>',
    '3556838003':
      '<path d="M 0.111 11.12 L 8.451 0 L 7.451 8 L 15.277 8 C 15.743 8 15.998 8.544 15.699 8.902 L 6.451 20 L 7.451 12 L 0.551 12 C 0.098 12 -0.161 11.483 0.111 11.12 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(4.549 2)"/>',
    '2750456129':
      '<path d="M 17.5 0.5 L 9 8 L 0.5 0.5 M 1 14 L 17 14 C 17.552 14 18 13.552 18 13 L 18 1 C 18 0.448 17.552 0 17 0 L 1 0 C 0.448 0 0 0.448 0 1 L 0 13 C 0 13.552 0.448 14 1 14 Z" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 5)"/>',
    // Mobile dock Expand (+) — Framer id from Core hydrate
    '2934251554':
      '<path d="M 8 0 L 8 16 M 0 8 L 16 8" fill="transparent" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(4 4)"/>',
  }
  const symbols = Object.entries(navIcons)
    .map(
      ([id, paths]) =>
        `<symbol id="${id}" viewBox="0 0 24 24">${paths}</symbol>`,
    )
    .join('')
  html = html.replace(
    '<body>',
    `<body><svg data-site-nav-icons="1" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">${symbols}</svg>`,
  )
}

// Hide template chrome + keep Work frames visible without Framer appear JS.
// Footer (.framer-1bb5m64) stays — hide promo links (.framer-id3y48) inside
// .framer-17gcras, keep © credit (.framer-1cwtrt5) + location/temp.
const siteCss = `<style data-site-chrome="hide">
#__framer-badge-container,
a.__framer-badge,
.framer-17gcras > .framer-id3y48,
a.framer-lc5qj1,
a[href*="lemonsqueezy.com"],
a[data-framer-name*="Remix"],
a[href*="framer.com/projects/new"],
a[href*="Become an affiliate"],
a[title*="Create a free website with Framer"] {
  display: none !important;
}
/* Empty flex siblings between #stack and footer ate extra 40px parent gaps (Core ≈ 40px). */
#overlay,
#template-overlay,
.framer-1vw3nn3 {
  display: none !important;
}
/* Footer under Signature: copyright + location / temp (promo links hidden above) */
footer.framer-1bb5m64 {
  display: flex !important;
  justify-content: center;
  width: 100%;
  /* Extra bottom pad so © / location clear the dock after LinkedIn re-shows it */
  padding: 0 16px 96px !important;
  gap: 12px !important;
}
footer.framer-1bb5m64 [data-framer-name="Default"] {
  gap: 8px !important;
}
footer.framer-1bb5m64 .framer-17gcras {
  display: flex !important;
  opacity: 1 !important;
}
footer.framer-1bb5m64 .framer-1cwtrt5,
footer.framer-1bb5m64 .framer-1e96kx6 {
  display: flex !important;
  opacity: 1 !important;
  visibility: visible !important;
  width: auto !important;
  height: auto !important;
  overflow: visible !important;
}
/* Bottom dock — style only; do not force display (keeps Desktop/Mobile SSR variants) */
nav.framer-SnlfX .framer-15hxf9g {
  background-color: var(--token-4408bbc7-5082-4eea-815c-db8a764eb59a, #fafafa) !important;
  box-shadow: 0 0 0 1px var(--token-a06af405-1a42-4b37-a140-2f458cf3d92b, rgba(23, 23, 23, 0.05)) !important;
}
/* Blur bar (Show) is decorative; clicks go to the dock sibling.
   Core swaps Show→Hide with the dock near Contact so footer stays sharp. */
.framer-107yea0-container,
.framer-vbS42[data-framer-name="Show"],
.framer-vbS42[data-framer-name="Hide"] {
  pointer-events: none !important;
}
.framer-vbS42[data-framer-name="Hide"],
.framer-107yea0-container:has(.framer-vbS42[data-framer-name="Hide"]) {
  /* display:none — opacity:0 still lets child backdrop-filter soft-blur the footer */
  display: none !important;
}
/* Work cards can reach z-index 20 while dragging. Keep the fixed dock above them. */
.framer-J0zH2 .framer-1bseqf8-container {
  z-index: 21;
  pointer-events: auto;
}
nav.framer-SnlfX a.framer-XGCiz {
  color: var(--token-dc84b68b-ddd2-4ed0-8ba9-2bfc3673668d, #7e7e7e) !important;
  text-decoration: none !important;
}
nav.framer-SnlfX a.framer-XGCiz svg {
  /* Core keeps grey icons on hover/active — only the pill animates */
  color: var(--token-dc84b68b-ddd2-4ed0-8ba9-2bfc3673668d, #7e7e7e) !important;
  --4rxgx6: var(--token-dc84b68b-ddd2-4ed0-8ba9-2bfc3673668d, #7e7e7e) !important;
  width: 20px !important;
  height: 20px !important;
  position: relative;
  z-index: 3 !important;
}
/* Core's 16px background grows from the center on hover. */
nav.framer-SnlfX a.framer-XGCiz {
  --site-dock-spring: linear(0 0%, 0.0235 2.5641025641025643%, 0.083 5.128205128205128%, 0.1647 7.692307692307692%, 0.2582 10.256410256410255%, 0.3557 12.82051282051282%, 0.4517 15.384615384615383%, 0.5423 17.94871794871795%, 0.6252 20.51282051282051%, 0.6991 23.076923076923077%, 0.7636 25.641025641025642%, 0.8186 28.205128205128208%, 0.8647 30.769230769230774%, 0.9025 33.333333333333336%, 0.933 35.8974358974359%, 0.9571 38.46153846153846%, 0.9756 41.02564102564102%, 0.9895 43.589743589743584%, 0.9996 46.153846153846146%, 1.0065 48.71794871794871%, 1.0111 51.28205128205127%, 1.0137 53.84615384615383%, 1.0149 56.410256410256395%, 1.0151 58.97435897435896%, 1.0146 61.53846153846152%, 1.0136 64.10256410256409%, 1.0123 66.66666666666666%, 1.0108 69.23076923076923%, 1.0093 71.7948717948718%, 1.0079 74.35897435897436%, 1.0066 76.92307692307693%, 1.0053 79.4871794871795%, 1.0043 82.05128205128207%, 1.0033 84.61538461538463%, 1.0025 87.17948717948718%, 1.0019 89.74358974358975%, 1.0013 92.30769230769232%, 1.0009 94.87179487179488%, 1.0006 97.43589743589743%, 1 100%);
}
nav.framer-SnlfX a.framer-XGCiz [data-framer-name="Background"] {
  width: auto;
  height: auto;
  inset: calc(50% - 8px);
  opacity: 0;
  transition: inset 400ms var(--site-dock-spring), opacity 400ms var(--site-dock-spring);
}
@media (hover: hover) {
  nav.framer-SnlfX a.framer-XGCiz:hover [data-framer-name="Background"] {
    inset: 0;
    opacity: 1;
  }
}
nav.framer-SnlfX div:has(> a.framer-XGCiz[href*="#"]) {
  transition: scale 450ms cubic-bezier(.2, .8, .3, 1);
}
nav.framer-SnlfX div:has(> a.framer-XGCiz[href*="#"]:active) {
  scale: .98;
}
/* Core desktop tooltip: 10px above the icon, fading in as it rises. */
nav.framer-SnlfX [data-site-dock-tooltip] {
  position: absolute;
  z-index: 11;
  bottom: calc(100% + 10px);
  left: 50%;
  translate: -50% 5px;
  opacity: 0;
  pointer-events: none;
  white-space: nowrap;
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--token-535c940b-4434-46ab-a38a-190c0941379c, #f2f2f2);
  color: var(--token-58507be5-8cf3-41b5-819b-33db1dcdd00c, #121212);
  font: 400 13px/18px "Inter Variable", Inter, sans-serif;
  letter-spacing: .01em;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .05), 0 10px 20px rgb(0 0 0 / .05);
  transition: translate 400ms var(--site-dock-spring), opacity 400ms var(--site-dock-spring);
}
nav.framer-SnlfX[data-framer-name="Desktop Shown"] a:focus-visible [data-site-dock-tooltip] {
  translate: -50% 0;
  opacity: 1;
}
@media (hover: hover) {
  nav.framer-SnlfX[data-framer-name="Desktop Shown"] a:hover [data-site-dock-tooltip] {
    translate: -50% 0;
    opacity: 1;
  }
}
/* Mobile Expand (+) + More Links — class toggle (SSR inline opacity/filter cleared in JS) */
nav.framer-SnlfX a[data-framer-name="Expand (Mobile)"] {
  color: var(--token-dc84b68b-ddd2-4ed0-8ba9-2bfc3673668d, #7e7e7e) !important;
  cursor: pointer;
}
nav.framer-SnlfX a[data-framer-name="Expand (Mobile)"] svg {
  color: inherit !important;
  --4rxgx6: currentColor !important;
  transition: transform 0.22s ease;
}
nav.framer-SnlfX.is-more-open a[data-framer-name="Expand (Mobile)"] svg,
nav.framer-SnlfX[data-site-nav-expanded="1"] a[data-framer-name="Expand (Mobile)"] svg {
  transform: rotate(45deg) !important;
  color: var(--token-58507be5-8cf3-41b5-819b-33db1dcdd00c, #121212) !important;
}
nav.framer-SnlfX .framer-1myhncg[data-framer-name="More Links"] {
  opacity: 0 !important;
  filter: blur(5px) !important;
  -webkit-filter: blur(5px) !important;
  visibility: hidden !important;
  pointer-events: none !important;
  transition: opacity 0.22s ease, filter 0.22s ease, visibility 0.22s ease;
}
nav.framer-SnlfX.is-more-open .framer-1myhncg[data-framer-name="More Links"],
nav.framer-SnlfX[data-site-nav-expanded="1"] .framer-1myhncg[data-framer-name="More Links"] {
  opacity: 1 !important;
  filter: none !important;
  -webkit-filter: none !important;
  visibility: visible !important;
  pointer-events: auto !important;
}
/* Mobile Hidden: keep More Links closed. */
nav.framer-SnlfX[data-framer-name="Mobile Hidden"] .framer-1myhncg[data-framer-name="More Links"] {
  opacity: 0 !important;
  filter: blur(5px) !important;
  -webkit-filter: blur(5px) !important;
  visibility: hidden !important;
  pointer-events: none !important;
}
/* Mobile dock shell centering. Container show/hide is WAAPI (Core spring FLIP). */
.framer-1bseqf8-container {
  transform: translateX(-50%) !important;
}
/* Hidden dock is opacity:0 but still hit-tests — that eats wheel/trackpad near Contact. */
nav.framer-SnlfX[data-framer-name="Mobile Hidden"] .framer-15hxf9g,
nav.framer-SnlfX[data-framer-name="Desktop Hidden"] .framer-15hxf9g,
nav.framer-SnlfX[data-framer-name="Mobile Hidden"] .framer-15hxf9g *,
nav.framer-SnlfX[data-framer-name="Desktop Hidden"] .framer-15hxf9g *,
.framer-1bseqf8-container:has(nav[data-framer-name="Mobile Hidden"]),
.framer-1bseqf8-container:has(nav[data-framer-name="Desktop Hidden"]) {
  pointer-events: none !important;
}
/* Message field: don't trap page wheel when content fits */
#contact textarea.framer-form-input {
  overflow-y: hidden;
  overscroll-behavior: contain;
}
#contact textarea.framer-form-input:focus {
  overflow-y: auto;
}
[data-framer-appear-id] {
  opacity: 1 !important;
  transform: none !important;
}
/* Signature Animator starts opacity:0 in SSR; JS reveal polyfill shows Chin. */
#signature[data-site-signature-drawn="1"] [data-framer-name="Animator"] {
  opacity: 1 !important;
  clip-path: none !important;
}
#stack section {
  opacity: 1 !important;
}
/* Desktop/tablet: static centered row (Stack Logos) */
#stack [data-site-stack-desktop="1"] ul[data-site-stack="1"],
#stack ul[data-site-stack="1"]:not([data-site-stack-loop]) {
  display: flex !important;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 24px;
  width: 100% !important;
  max-width: 100% !important;
  margin: 0;
  padding: 0;
  list-style: none;
  transform: none !important;
}
/* Do NOT force display — keeps Framer hidden-erki3y (mobile) / breakpoint variants working */
#stack [data-site-stack-desktop="1"] {
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 40px;
}
@media (min-width: 810px) {
  #stack [data-site-stack-desktop="1"].hidden-erki3y {
    display: flex !important;
  }
}
/* Mobile Logos w/Ticker — match Core section mask + 48px track; motion via JS (sites script_main off) */
#stack .framer-klyXl .framer-128elfv-container {
  height: 48px !important;
}
#stack .framer-0a9rg section,
#stack .framer-le5jiq-container section {
  overflow: hidden !important;
  display: flex !important;
  align-items: center !important;
  height: 100% !important;
  padding: 0 16px !important;
  -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,0) 0%, #000 7.5%, #000 92.5%, rgba(0,0,0,0) 100%) !important;
  mask-image: linear-gradient(to right, rgba(0,0,0,0) 0%, #000 7.5%, #000 92.5%, rgba(0,0,0,0) 100%) !important;
}
#stack ul[data-site-stack-loop="1"] {
  display: flex !important;
  flex-wrap: nowrap !important;
  align-items: center;
  gap: 24px !important;
  width: 100% !important;
  max-width: 100% !important;
  margin: 0;
  padding: 0;
  list-style: none;
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) {
  #stack ul[data-site-stack-loop="1"] {
    transform: none !important;
    flex-wrap: wrap !important;
    justify-content: center;
  }
}
#stack [data-site-stack="1"] a:hover img {
  opacity: 0.75;
}
#testimonials .framer-VOJNL {
  gap: 10px !important;
}
/* Only the outer cards resize. Keep the quote and author at a fixed layout width. */
#testimonials .framer-VOJNL > [data-site-testimonial] {
  flex: 0 0 auto !important;
  width: calc((100% - 410px) / 2);
  min-width: 0;
  max-width: none;
  overflow: hidden;
  border-radius: 16px;
}
#testimonials .framer-VOJNL > [data-site-testimonial="active"] {
  width: 390px;
}
#testimonials .framer-VOJNL[data-site-testimonial-motion] > [data-site-testimonial] {
  transition: width 360ms cubic-bezier(.25, .8, .25, 1);
}
/* Card follows container width → inactive gets real right border; content stays 390 layout */
#testimonials .framer-9Ad2P {
  cursor: pointer !important;
  transition: filter 360ms cubic-bezier(.25, .8, .25, 1), opacity 360ms cubic-bezier(.25, .8, .25, 1);
  width: 100% !important;
  min-width: 0 !important;
  max-width: none !important;
  flex: none !important;
  height: 256px !important;
  overflow: hidden !important;
  border-radius: 16px !important;
  box-shadow: inset 0 0 0 1px rgba(23, 23, 23, 0.08) !important;
}
/* Keep quote/footer at Core metrics so text doesn’t reflow while collapsing */
#testimonials .framer-9Ad2P .framer-1k0dy1l,
#testimonials .framer-9Ad2P [data-framer-name="Text"],
#testimonials .framer-9Ad2P .framer-el9tiw {
  width: 358px !important;
  max-width: 358px !important;
  right: unset !important;
}
/* Match Core: Active stays full + sharp; Inactive keeps quote peek, just dimmed */
#testimonials .framer-9Ad2P[data-framer-name="Active"] {
  filter: grayscale(0) !important;
  -webkit-filter: grayscale(0) !important;
  opacity: 1 !important;
}
#testimonials .framer-9Ad2P[data-framer-name="Inactive"] {
  filter: grayscale(1) !important;
  -webkit-filter: grayscale(1) !important;
  opacity: 0.4 !important;
}
#testimonials .framer-9Ad2P[data-framer-name="Inactive"] img {
  object-fit: cover !important;
  object-position: center center !important;
}
#testimonials .framer-9Ad2P[data-framer-name="Inactive"]:hover {
  opacity: 0.7 !important;
  filter: grayscale(0.35) !important;
  -webkit-filter: grayscale(0.35) !important;
}
/* No text fade mask — hard clip via overflow like Core’s hydrated look */
#testimonials .framer-9Ad2P .framer-1k0dy1l,
#testimonials .framer-9Ad2P [data-framer-name="Text"],
#testimonials .framer-9Ad2P .framer-el9tiw,
#testimonials .framer-9Ad2P .framer-text {
  mask: none !important;
  -webkit-mask: none !important;
  mask-image: none !important;
  -webkit-mask-image: none !important;
}
#testimonials .framer-9Ad2P[data-framer-name="Active"] .framer-1k0dy1l,
#testimonials .framer-9Ad2P[data-framer-name="Active"] .framer-1k0dy1l *,
#testimonials .framer-9Ad2P[data-framer-name="Active"] [data-framer-name="Text"],
#testimonials .framer-9Ad2P[data-framer-name="Active"] [data-framer-name="Text"] *,
#testimonials .framer-9Ad2P[data-framer-name="Active"] .framer-el9tiw,
#testimonials .framer-9Ad2P[data-framer-name="Active"] .framer-text {
  color: #121212 !important;
  -webkit-text-fill-color: #121212 !important;
  --framer-text-color: #121212 !important;
  --extracted-r6o4lv: #121212 !important;
  opacity: 1 !important;
  visibility: visible !important;
  filter: none !important;
  -webkit-filter: none !important;
  line-height: 1.45 !important;
}
#testimonials .framer-9Ad2P[data-framer-name="Inactive"] .framer-1k0dy1l,
#testimonials .framer-9Ad2P[data-framer-name="Inactive"] [data-framer-name="Text"] {
  visibility: visible !important;
  opacity: 1 !important;
}
@media (prefers-reduced-motion: reduce) {
  #testimonials .framer-VOJNL[data-site-testimonial-motion] > [data-site-testimonial],
  #testimonials .framer-9Ad2P,
  #testimonials .framer-9Ad2P [data-framer-name],
  #testimonials .framer-9Ad2P .framer-1k0dy1l {
    transition: none !important;
  }
}
#intro .framer-1h93sn8,
#intro .framer-1h93sn8 [data-framer-background-image-wrapper],
#intro .framer-1h93sn8 img {
  object-fit: cover !important;
  object-position: center center !important;
}
#intro .framer-1h93sn8 img {
  width: 100% !important;
  height: 100% !important;
}
/* Fill work frames — match Core img CSS (center cover; no top-crop overrides) */
[data-framer-name="Work Image"] [data-framer-background-image-wrapper],
[data-framer-name="Work Image"] [data-framer-background-image-wrapper] > img,
#work .framer-Tmfpb [data-framer-background-image-wrapper],
#work .framer-Tmfpb [data-framer-background-image-wrapper] > img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  object-position: center center !important;
}
/* Press C hint — Core only shows it at ≥1200px */
.framer-yc7htj.hidden-17gbdkv,
.framer-yc7htj.hidden-erki3y {
  display: flex !important;
}
#work .framer-Tmfpb .framer-13wibe0 {
  height: 100% !important;
}
/* Work fan — match Core: Static=pointer; Interactive=grab + drag */
#work .framer-1euo56 [class*="-container"] {
  transform-origin: 50% 50%;
}
#work .framer-Tmfpb[data-framer-name="Interactive"] {
  cursor: grab;
  will-change: transform;
  touch-action: none;
}
#work .framer-Tmfpb[data-framer-name="Static"] {
  cursor: pointer;
}
#work .framer-1euo56[data-site-work-stack="1"] .framer-Tmfpb {
  cursor: pointer;
  touch-action: auto;
}
#work .framer-Tmfpb.is-dragging {
  cursor: grabbing;
  z-index: 20 !important;
}
@media (prefers-reduced-motion: reduce) {
  nav.framer-SnlfX a.framer-XGCiz [data-framer-name="Background"],
  nav.framer-SnlfX a.framer-XGCiz svg,
  nav.framer-SnlfX [data-site-dock-tooltip],
  nav.framer-SnlfX div:has(> a.framer-XGCiz[href*="#"]) {
    transition: none !important;
  }
}
</style>`
if (!html.includes('data-site-chrome="hide"')) {
  html = html.replace('</head>', `${siteCss}</head>`)
}

// Header clock: Core SSR freezes UTC; drive Asia/Ho_Chi_Minh (ICT, UTC+7).
html = html.replace(
  /0<!-- -->:<!-- -->08<!-- -->:00<!-- --> UTC/,
  '<span data-site-clock="1">--:--:-- ICT</span>',
)

// Framer script_main handles interactions (like sites/). We only restore Chin content once after hydrate.
const projectByImage = Object.fromEntries(projects.map((p) => [p.image, p.href]))
const ventureHrefs = ventures.map((v) => v.href)
const experienceHrefs = experience.map((e) => ('href' in e ? e.href : undefined))
const workImageSwaps = projects.map((p) => ({
  core: p.coreImageId,
  local: p.image,
}))
const clickScript = `<script data-site-links="1">
(() => {
  const projectByImage = ${JSON.stringify(projectByImage)};
  const ventures = ${JSON.stringify(ventureHrefs)};
  const experience = ${JSON.stringify(experienceHrefs)};
  const workMotion = ${JSON.stringify(workMotion)};
  const textPairs = ${JSON.stringify(textPairs)};
  const hrefPairs = ${JSON.stringify(hrefPairs)};
  const workImageSwaps = ${JSON.stringify(workImageSwaps)};
  const grooveImg = ${JSON.stringify(faviconDataUri(profile.company.favicon))};
  const open = (href) => { if (href) window.open(href, '_blank', 'noopener'); };
  const hasFramer = () => !!document.querySelector('script[data-framer-bundle="main"]');
  /** Signature appear + stroke draw (Framer Animator needs script_main). */
  const wireSignature = () => {
    const root = document.querySelector('#signature');
    if (!(root instanceof HTMLElement) || root.dataset.siteSignatureBound === '1') return;
    root.dataset.siteSignatureBound = '1';
    const anim = root.querySelector('[data-framer-name="Animator"]');
    if (!(anim instanceof HTMLElement)) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveal = () => {
      if (root.dataset.siteSignatureDrawn === '1') return;
      root.dataset.siteSignatureDrawn = '1';
      anim.style.willChange = 'opacity, clip-path';
      if (reduce) {
        anim.style.opacity = '1';
        anim.style.clipPath = 'none';
        return;
      }
      anim.style.opacity = '0';
      anim.style.clipPath = 'inset(0 100% 0 0)';
      anim.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
        ],
        { duration: 1100, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
      ).finished.then(() => {
        anim.style.opacity = '1';
        anim.style.clipPath = 'none';
      }).catch(() => {});
    };
    if (typeof IntersectionObserver === 'undefined') {
      reveal();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting && e.intersectionRatio > 0.25)) return;
        reveal();
        io.disconnect();
      },
      { threshold: [0, 0.25, 0.5] },
    );
    io.observe(root);
  };
  /** Contact form → mailto (Framer Forms unavailable without script_main). Enter sends; Shift+Enter newline. */
  const wireContactForm = (email) => {
    const form = document.querySelector('#contact form.framer-cvu6ig, #contact form');
    if (!(form instanceof HTMLFormElement) || form.dataset.siteContactBound === '1') return;
    form.dataset.siteContactBound = '1';
    const valueOf = (name) => {
      const el = form.elements.namedItem(name);
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) return el.value.trim();
      return '';
    };
    const send = () => {
      const name = valueOf('Name') || valueOf('name');
      const from = valueOf('Email') || valueOf('email');
      const message = valueOf('Message') || valueOf('message');
      if (!message) {
        const msg = form.querySelector('textarea[name="Message"], textarea[name="message"], textarea');
        if (msg instanceof HTMLTextAreaElement) msg.focus();
        return false;
      }
      const subject = encodeURIComponent(name ? 'Portfolio ping from ' + name : 'Portfolio ping');
      const body = encodeURIComponent(
        message + (name || from ? '\\n\\n— ' + [name, from ? '<' + from + '>' : ''].filter(Boolean).join(' ') : ''),
      );
      window.location.href = 'mailto:' + email + '?subject=' + subject + '&body=' + body;
      return true;
    };
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      send();
    });
    form.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      const target = event.target;
      if (target instanceof HTMLTextAreaElement) {
        if (event.shiftKey) return; // newline
        event.preventDefault();
        send();
        return;
      }
      if (target instanceof HTMLInputElement) {
        event.preventDefault();
        send();
      }
    });
  };
  const replaceAttr = (attr, from, to) => {
    document.querySelectorAll('[' + attr + ']').forEach((el) => {
      const v = el.getAttribute(attr);
      if (v && v.includes(from)) el.setAttribute(attr, v.split(from).join(to));
    });
  };
  const replaceText = (from, to) => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      if (n.nodeValue && n.nodeValue.includes(from)) n.nodeValue = n.nodeValue.split(from).join(to);
    }
  };
  const restoreChin = () => {
    for (const [from, to] of textPairs) {
      replaceText(from, to);
      replaceAttr('alt', from, to);
      replaceAttr('aria-label', from, to);
      replaceAttr('content', from, to);
    }
    for (const [from, to] of hrefPairs) {
      replaceAttr('href', from, to);
    }
    // Work screenshots
    for (const { core, local } of workImageSwaps) {
      document.querySelectorAll('img[src*="' + core + '"]').forEach((img) => {
        img.setAttribute('src', local);
        img.removeAttribute('srcset');
      });
      document.querySelectorAll('[style*="' + core + '"]').forEach((el) => {
        el.setAttribute('style', (el.getAttribute('style') || '').split(core).join(local));
      });
    }
    // Avatar
    document.querySelectorAll('img[src*="HlR3damh8kKyI7i14lkzWGxts"]').forEach((img) => {
      img.setAttribute('src', '/avatar.jpg');
      img.removeAttribute('srcset');
    });
    // Groove chips in testimonials (Jacob company marks → groove favicon)
    document.querySelectorAll('#testimonials img[width="20"][height="20"]').forEach((img) => {
      const src = img.getAttribute('src') || '';
      if (src.startsWith('data:image') || src.includes('framerusercontent')) {
        img.setAttribute('src', grooveImg);
        img.setAttribute('style', 'width:100%;height:100%;object-fit:contain;border-radius:5px;background:#111111;display:block;image-rendering:auto');
      }
    });
    // Intro / experience company chips already img in SSR; re-hit Wait marks if Framer restored SVGs
    document.querySelectorAll('#intro img[width="20"][height="20"], #experience img[width="20"][height="20"]').forEach((img) => {
      const parent = img.closest('[data-framer-name], a');
      const name = parent?.getAttribute('data-framer-name') || '';
      if (name === 'Groove' || name === 'Wait' || (img.getAttribute('style') || '').includes('#111111')) {
        img.setAttribute('src', grooveImg);
      }
    });
  };
  const waitFramer = () => new Promise((resolve) => {
    if (!hasFramer()) { resolve(false); return; }
    let done = false;
    const finish = () => { if (done) return; done = true; resolve(true); };
    // Module may already be executing by DOMContentLoaded — settle then restore.
    const settle = () => setTimeout(finish, 700);
    const s = document.querySelector('script[data-framer-bundle="main"]');
    if (s) s.addEventListener('load', settle, { once: true });
    // Fallback: don't wait forever if load already fired.
    setTimeout(settle, 200);
    setTimeout(finish, 3000);
  });
  const tickClock = () => {
    const el = document.querySelector('[data-site-clock="1"]');
    if (!el) return;
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t)?.value ?? '00';
    el.textContent = get('hour') + ':' + get('minute') + ':' + get('second') + ' ICT';
  };
  const wire = async () => {
    document.documentElement.classList.add('site-booting');
    const framerOn = await waitFramer();
    if (framerOn) restoreChin();
    document.documentElement.classList.add('site-ready');
    document.documentElement.classList.remove('site-booting');
    tickClock();
    setInterval(tickClock, 1000);
    // When Framer script_main is live, it owns dock/Work/stack/testimonials motion.
    // Keep polyfills only as fallback if hydration was stripped.
    if (framerOn) {
      const bindChinExtras = () => {
        const rows = [...document.querySelectorAll('[data-framer-name="Venture"]')];
        let v = 0;
        for (const row of rows) {
          if (!row.offsetParent) continue;
          const href = ventures[v % ventures.length];
          v += 1;
          const a = row.closest('a') || row.querySelector('a');
          if (a && href) a.setAttribute('href', href);
        }
        document.querySelectorAll('#work .framer-Tmfpb').forEach((card) => {
          if (card.dataset.siteWorkBound === '1') return;
          const img = card.querySelector('img');
          const src = img?.getAttribute('src') || '';
          const hit = workImageSwaps.find((w) => src.includes(w.core) || src.includes(w.local));
          const mapped = projectByImage[src] || (hit ? projectByImage[hit.local] : undefined);
          if (!mapped) return;
          card.dataset.siteWorkBound = '1';
          card.addEventListener('click', () => open(mapped));
        });
      };
      bindChinExtras();
      // If Framer re-commits Jacob copy once more, restore a few times then stop.
      let guards = 0;
      const guard = setInterval(() => {
        guards += 1;
        if ((document.body.innerText || '').includes('Jacob Vos')) {
          restoreChin();
          bindChinExtras();
        }
        if (guards >= 10) clearInterval(guard);
      }, 400);
      const email = ${JSON.stringify(EMAIL)};
      const copyEmail = async () => {
        try { await navigator.clipboard.writeText(email); } catch {}
      };
      document.addEventListener('keydown', (event) => {
        if (event.key !== 'c' && event.key !== 'C') return;
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        if (event.target instanceof HTMLElement && event.target.isContentEditable) return;
        if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
        event.preventDefault();
        void copyEmail();
      });
      const hintRow = document.querySelector('.framer-yc7htj');
      hintRow?.addEventListener('click', () => { void copyEmail(); });
      if (hintRow) hintRow.style.cursor = 'pointer';
      wireContactForm(email);
      wireSignature();
      return;
    }
    // STACK mobile ticker — mirrors Core "Logos w/Ticker" (~30.6px/s, ×3 clones, sites/ untouched).
    {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const speed = 30.6;
      const tickers = [...document.querySelectorAll('#stack ul[data-site-stack-loop="1"]')];
      for (const ul of tickers) {
        if (reduce) continue;
        const kids = [...ul.children];
        const setCount = kids.length / 3;
        if (!Number.isInteger(setCount) || setCount < 1) continue;
        let x = 0;
        let setW = 0;
        let last = performance.now();
        const measure = () => {
          const a = kids[0];
          const b = kids[setCount];
          if (!a || !b) return;
          setW = b.offsetLeft - a.offsetLeft;
        };
        measure();
        const frame = (now) => {
          if (!ul.isConnected) return;
          if (!ul.offsetParent) {
            last = now;
            requestAnimationFrame(frame);
            return;
          }
          if (!setW) measure();
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          x -= speed * dt;
          if (setW > 0 && -x >= setW) x += setW;
          ul.style.transform = 'translateX(' + x + 'px)';
          requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
        window.addEventListener('resize', () => { setW = 0; measure(); }, { passive: true });
      }
    }
    // Work fan: match Core — fan ±4° on desktop/tablet; flat stack on mobile (column).
    // sites/ SSR keeps rotate inline; Framer hydrate clears it on mobile — we must too.
    {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const fanAngles = workMotion.fanAngles || [4, -4, 4, -4];
      const hoverScale = workMotion.hoverScale || 1.01;
      const dragScale = workMotion.dragScale || 0.979;
      const dragTilt = workMotion.dragTilt || 0.025;
      const springPull = workMotion.springPull || 0.2;
      const springDrag = workMotion.springDrag || 0.68;
      const workRoot = () => document.querySelector('#work .framer-1euo56');
      const isMobileStack = () => {
        const el = workRoot();
        return !!el && getComputedStyle(el).flexDirection === 'column';
      };
      let workAbort = null;
      const bindWork = () => {
        if (workAbort) workAbort.abort();
        workAbort = new AbortController();
        const { signal } = workAbort;
        const stack = isMobileStack();
        const root = workRoot();
        if (root) root.setAttribute('data-site-work-stack', stack ? '1' : '0');
        const cards = [...document.querySelectorAll('#work .framer-Tmfpb')].filter((el) => el.offsetParent);
        cards.forEach((card, index) => {
          const wrap = card.closest('[class*="-container"]') || card.parentElement;
          if (!wrap) return;
          const img = card.querySelector('img[src^="/work/"]');
          const href = img ? projectByImage[img.getAttribute('src') || ''] : undefined;
          // Core mobile: transform none. Fan breakpoints: alternating ±4°.
          const restRotate = stack ? 0 : (fanAngles[index % fanAngles.length] ?? 0);
          // Tablet fan CSS uses transform:translate(-50%,-50%) on the wrapper.
          // Scaling must COMPOSE with that — bare scale() jumps the card (Core keeps both).
          const wrapCenter = (() => {
            const prev = wrap.style.transform;
            wrap.style.transform = '';
            const m = /matrix\(([^)]+)\)/.exec(getComputedStyle(wrap).transform || '');
            wrap.style.transform = prev;
            if (!m) return false;
            const n = m[1].split(',').map(Number);
            return Math.abs(n[4]) > 1 || Math.abs(n[5]) > 1;
          })();
          // Desktop Interactive can drag; tablet Static is hover-scale only (matches Core).
          const canDrag = !stack && card.getAttribute('data-framer-name') === 'Interactive';
          // Same spring as Core dock / motion (~400ms).
          const workSpring = 'linear(0 0%, 0.0235 2.56%, 0.083 5.13%, 0.1647 7.69%, 0.2582 10.26%, 0.3557 12.82%, 0.4517 15.38%, 0.5423 17.95%, 0.6252 20.51%, 0.6991 23.08%, 0.7636 25.64%, 0.8186 28.21%, 0.8647 30.77%, 0.9025 33.33%, 0.933 35.9%, 0.9571 38.46%, 0.9756 41.03%, 0.9895 43.59%, 0.9996 46.15%, 1.0065 48.72%, 1.0111 51.28%, 1.0137 53.85%, 1.0149 56.41%, 1.0151 58.97%, 1.0146 61.54%, 1.0136 64.1%, 1.0123 66.67%, 1.0108 69.23%, 1.0093 71.79%, 1.0079 74.36%, 1.0066 76.92%, 1.0053 79.49%, 1.0043 82.05%, 1.0033 84.62%, 1.0025 87.18%, 1.0019 89.74%, 1.0013 92.31%, 1.0009 94.87%, 1.0006 97.44%, 1 100%)';
          let wrapAnim = null;
          let ox = 0, oy = 0, vx = 0, vy = 0, tx = 0, ty = 0;
          let dragging = false, moved = false, pointerId = 0, startX = 0, startY = 0, raf = 0;
          let wrapScale = 1;
          const wrapTransformFor = (scale) => {
            if (!scale || scale === 1) return wrapCenter ? 'translate(-50%, -50%)' : 'none';
            return wrapCenter
              ? 'translate(-50%, -50%) scale(' + scale + ')'
              : 'scale(' + scale + ')';
          };
          const applyWrapScale = (scale) => {
            const next = scale || 1;
            // Core writes opacity + will-change + transform on the wrapper.
            wrap.style.opacity = '1';
            if (next === 1) {
              wrap.style.removeProperty('will-change');
              if (wrapCenter) wrap.style.transform = 'translate(-50%, -50%)';
              else wrap.style.removeProperty('transform');
              return;
            }
            wrap.style.willChange = 'transform';
            wrap.style.transform = wrapTransformFor(next);
          };
          const setWrapScale = (scale, instant) => {
            const next = scale || 1;
            if (wrapAnim) {
              try { wrapAnim.cancel(); } catch {}
              wrapAnim = null;
            }
            if (instant || reduce || next === wrapScale) {
              wrapScale = next;
              applyWrapScale(next);
              return;
            }
            const from = wrapScale;
            wrapScale = next;
            // Keep centering translate stable; only animate scale (matches Core Motion spring).
            const anim = wrap.animate(
              [
                { transform: wrapTransformFor(from) },
                { transform: wrapTransformFor(next) },
              ],
              { duration: 400, easing: workSpring, fill: 'forwards' },
            );
            wrapAnim = anim;
            anim.finished.then(() => {
              if (wrapAnim !== anim) return;
              applyWrapScale(next);
              try { anim.cancel(); } catch {}
              wrapAnim = null;
            }).catch(() => {});
          };
          const paint = () => {
            const hovering = !stack && (card.classList.contains('is-hover') || card.classList.contains('hover'));
            // Core: hover/drag scale lives on the wrapper; card keeps rotate (+ drag translate/tilt).
            if (!stack) {
              if (dragging) setWrapScale(dragScale, true);
              else if (hovering) setWrapScale(hoverScale, false);
              else setWrapScale(1, false);
            } else {
              setWrapScale(1, true);
            }
            const rot = restRotate + (dragging && canDrag ? vx * dragTilt : 0);
            if (stack && !dragging && tx === 0 && ty === 0) {
              // Match Core mobile Static cards exactly.
              card.style.transform = 'none';
              return;
            }
            if (!dragging && tx === 0 && ty === 0) {
              card.style.transform = 'rotate(' + restRotate + 'deg)';
              return;
            }
            card.style.transform = 'translateX(' + tx + 'px) translateY(' + ty + 'px) rotate(' + rot + 'deg)';
          };
          const spring = () => {
            cancelAnimationFrame(raf);
            const step = () => {
              vx += (0 - tx) * springPull;
              vy += (0 - ty) * springPull;
              vx *= springDrag; vy *= springDrag;
              tx += vx; ty += vy;
              if (Math.abs(tx) < 0.2 && Math.abs(ty) < 0.2 && Math.abs(vx) < 0.2 && Math.abs(vy) < 0.2) {
                tx = 0; ty = 0; vx = 0; vy = 0;
                paint();
                return;
              }
              paint();
              raf = requestAnimationFrame(step);
            };
            raf = requestAnimationFrame(step);
          };
          // Core leaves wrapper z-index to stylesheet (4/1/5/1…); only bump while dragging.
          card.addEventListener('pointerenter', () => {
            if (dragging || stack) return;
            card.classList.add('is-hover', 'hover');
            if (!reduce) paint();
          }, { signal });
          card.addEventListener('pointerleave', () => {
            if (dragging) return;
            card.classList.remove('is-hover', 'hover');
            if (!reduce) paint();
          }, { signal });
          card.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            if (!canDrag) {
              // Static (tablet): click opens; no drag physics.
              if (href) {
                moved = false;
                pointerId = e.pointerId;
                startX = e.clientX; startY = e.clientY;
                card.setPointerCapture?.(pointerId);
              }
              return;
            }
            dragging = true; moved = false; pointerId = e.pointerId;
            startX = e.clientX; startY = e.clientY;
            ox = e.clientX - tx; oy = e.clientY - ty;
            card.classList.add('is-dragging');
            wrap.style.zIndex = '20';
            wrap.style.transition = 'none';
            card.setPointerCapture?.(pointerId);
            paint();
            e.preventDefault();
          }, { signal });
          card.addEventListener('pointermove', (e) => {
            if (!canDrag) {
              if (pointerId && e.pointerId === pointerId && Math.hypot(e.clientX - startX, e.clientY - startY) > 6) moved = true;
              return;
            }
            if (!dragging || e.pointerId !== pointerId) return;
            const nx = e.clientX - ox; const ny = e.clientY - oy;
            vx = nx - tx; vy = ny - ty;
            tx = nx; ty = ny;
            if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) moved = true;
            paint();
          }, { signal });
          const endDrag = (e) => {
            if (!canDrag) {
              if (pointerId && (!e || e.pointerId === pointerId)) {
                card.releasePointerCapture?.(pointerId);
                pointerId = 0;
                if (!moved && href) open(href);
              }
              return;
            }
            if (!dragging || (e && e.pointerId !== pointerId)) return;
            dragging = false;
            card.classList.remove('is-dragging');
            card.releasePointerCapture?.(pointerId);
            wrap.style.transition = '';
            wrap.style.removeProperty('z-index');
            if (!card.matches(':hover')) {
              card.classList.remove('is-hover', 'hover');
            }
            if (reduce) { tx = 0; ty = 0; paint(); }
            else spring();
            paint();
            if (!moved && href) open(href);
          };
          card.addEventListener('pointerup', endDrag, { signal });
          card.addEventListener('pointercancel', endDrag, { signal });
          paint();
        });
      };
      bindWork();
      let resizeTimer = 0;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(bindWork, 180);
      });
    }
    const rows = [...document.querySelectorAll('[data-framer-name="Venture"]')];
    let v = 0;
    for (const row of rows) {
      if (!row.offsetParent) continue;
      const href = ventures[v % ventures.length];
      v += 1;
      const a = row.closest('a') || row.querySelector('a');
      if (a) a.setAttribute('href', href);
      else {
        row.style.cursor = 'pointer';
        row.addEventListener('click', () => open(href));
      }
    }
    // Experience company chips (Groove / Viet Money / UrbanOS)
    const chips = [...document.querySelectorAll('.framer-13xdc6r[data-framer-name="Company"]')];
    let c = 0;
    for (const chip of chips) {
      if (!chip.offsetParent) continue;
      const href = experience[c % experience.length];
      c += 1;
      if (!href) continue;
      chip.style.cursor = 'pointer';
      chip.addEventListener('click', (e) => { e.preventDefault(); open(href); });
    }
    // Testimonials: expand/collapse spring (one opens, others collapse) — Core clip peek.
    const people = ${JSON.stringify(
      testimonials.map((t) => ({
        who: t.who,
        href: 'href' in t ? t.href : undefined,
      })),
    )};
    const root = document.querySelector('#testimonials');
    const desk = root?.querySelector('.framer-VOJNL');
    if (desk && people.length) {
      const variantByIndex = ['framer-v-311d0r', 'framer-v-al7ou6', 'framer-v-13tkpik'];
      const wrapSel = ['.framer-d4gtek-container', '.framer-1u8eek6-container', '.framer-1pqs5dv-container'];
      const wraps = wrapSel.map((sel) => desk.querySelector(sel)).filter(Boolean);
      const cards = wraps.map((w) => w.querySelector('.framer-9Ad2P')).filter(Boolean);
      let current = Math.max(0, cards.findIndex((c) => c.getAttribute('data-framer-name') === 'Active'));
      const paintCards = (index) => {
        cards.forEach((card, i) => {
          const on = i === index;
          const person = people[i];
          card.setAttribute('data-framer-name', on ? 'Active' : 'Inactive');
          card.classList.toggle('framer-v-1t7h6vn', on);
          card.classList.toggle('framer-v-etlxe2', !on);
          wraps[i].setAttribute('data-site-testimonial', on ? 'active' : 'inactive');
          card.title = on
            ? (person?.href ? 'Open LinkedIn — ' + (person.who || '') : person?.who || '')
            : 'Show ' + (person?.who || 'testimonial');
          card.querySelectorAll('.framer-1k0dy1l, [data-framer-name="Text"], [data-framer-name="Name + Role"], [data-framer-name="Name"], [data-framer-name="Role"], .framer-el9tiw, .framer-text, p').forEach((node) => {
            if (!(node instanceof HTMLElement)) return;
            node.style.setProperty('visibility', 'visible', 'important');
            node.style.setProperty('opacity', '1', 'important');
            node.style.setProperty('mask', 'none', 'important');
            node.style.setProperty('-webkit-mask', 'none', 'important');
            if (on) {
              node.style.setProperty('color', '#121212', 'important');
              node.style.setProperty('-webkit-text-fill-color', '#121212', 'important');
              node.style.setProperty('--framer-text-color', '#121212');
              node.style.setProperty('--extracted-r6o4lv', '#121212');
              node.style.setProperty('filter', 'none', 'important');
            }
          });
        });
      };

      const setActive = (index) => {
        current = index;
        desk.classList.remove(...variantByIndex);
        desk.classList.add(variantByIndex[index]);
        desk.setAttribute('data-framer-name', '#' + (index + 1));
        paintCards(index);
      };

      cards.forEach((card, i) => {
        // Hover expands (desktop); click still opens LinkedIn when already active,
        // and expands on tap for touch devices.
        card.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'touch' && i !== current) setActive(i);
        });
        card.addEventListener('click', (e) => {
          const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
          if (link) {
            e.stopPropagation();
            open(link.href);
            e.preventDefault();
            return;
          }
          e.preventDefault();
          e.stopPropagation();
          if (i === current) {
            if (people[i]?.href) open(people[i].href);
            return;
          }
          setActive(i);
        });
      });
      setActive(current);
      requestAnimationFrame(() => desk.setAttribute('data-site-testimonial-motion', ''));
    }

    // Press C → copy email (Framer hydration is off on this static build).
    const email = ${JSON.stringify(EMAIL)};
    const hintRow = document.querySelector('.framer-yc7htj');
    const hintTail = hintRow?.querySelector('.framer-1y05oth .framer-text, .framer-1y05oth p');
    const hintDefault = hintTail?.textContent || 'to copy my email';
    let hintTimer = 0;
    const flashHint = (msg) => {
      if (!hintTail) return;
      hintTail.textContent = msg;
      window.clearTimeout(hintTimer);
      hintTimer = window.setTimeout(() => { hintTail.textContent = hintDefault; }, 1800);
    };
    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(email);
        flashHint('Email copied');
      } catch {
        flashHint(email);
      }
    };
    window.addEventListener('keydown', (event) => {
      if (event.key.toLowerCase() !== 'c') return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = (event.target instanceof HTMLElement ? event.target.tagName : '');
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.target instanceof HTMLElement && event.target.isContentEditable) return;
      event.preventDefault();
      void copyEmail();
    });
    hintRow?.addEventListener('click', () => { void copyEmail(); });
    if (hintRow) hintRow.style.cursor = 'pointer';

    // Contact: Send message / ↵ Enter → mailto (Shift+Enter keeps newline in Message).
    wireContactForm(email);
    // Signature: Core appear + ink draw under Contact.
    wireSignature();

    // Bottom dock: smooth anchor navigation and mobile expansion.
    {
      const dockLinks = [...document.querySelectorAll('nav.framer-SnlfX a.framer-XGCiz[href*="#"]')];
      const mobileNavs = [...document.querySelectorAll('nav.framer-SnlfX[data-framer-name="Mobile Shown"]')];
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      const sectionOf = (href) => {
        const hash = (href || '').split('#').pop();
        if (!hash) return null;
        return document.getElementById(hash);
      };
      const setExpanded = (nav, open) => {
        nav.setAttribute('data-site-nav-expanded', open ? '1' : '0');
        nav.classList.toggle('is-more-open', !!open);
      };
      const dockLabels = {
        intro: 'Intro', work: 'Work', experience: 'Experience', testimonials: 'Testimonials',
        stack: 'Stack', ventures: 'Ventures', writing: 'Writing', personal: 'Personal', contact: 'Contact',
      };
      for (const a of dockLinks) {
        // Let the CSS hover transition drive the server-rendered background.
        const bg = a.querySelector('[data-framer-name="Background"]');
        if (bg instanceof HTMLElement) {
          bg.style.removeProperty('transform');
          bg.style.removeProperty('opacity');
        }
        const section = a.hash.slice(1);
        const label = dockLabels[section];
        if (label) {
          a.setAttribute('aria-label', label);
          if (a.closest('nav[data-framer-name="Desktop Shown"]')) {
            const tooltip = document.createElement('span');
            tooltip.setAttribute('data-site-dock-tooltip', '');
            tooltip.setAttribute('aria-hidden', 'true');
            tooltip.textContent = label;
            a.append(tooltip);
          }
        }
        a.addEventListener('click', (e) => {
          const el = sectionOf(a.getAttribute('href'));
          if (!el) return;
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const id = el.id;
          history.replaceState(null, '', '#' + id);
        });
      }
      for (const nav of mobileNavs) {
        // Strip Framer SSR rest-state so class/attr CSS can show/hide reliably.
        const more = nav.querySelector('.framer-1myhncg[data-framer-name="More Links"]');
        if (more instanceof HTMLElement) {
          more.style.removeProperty('opacity');
          more.style.removeProperty('filter');
          more.style.removeProperty('-webkit-filter');
          more.style.removeProperty('visibility');
        }
        setExpanded(nav, false);
        const expand = nav.querySelector('a[data-framer-name="Expand (Mobile)"]');
        expand?.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (nav.getAttribute('data-framer-name') === 'Mobile Hidden') return;
          const open = !nav.classList.contains('is-more-open');
          setExpanded(nav, open);
        });
      }
      document.addEventListener('pointerdown', (e) => {
        const t = e.target;
        if (!(t instanceof Element)) return;
        for (const nav of mobileNavs) {
          if (!nav.classList.contains('is-more-open')) continue;
          // Only dismiss when tapping outside the dock — stay open while using icons on either row.
          if (!nav.contains(t)) setExpanded(nav, false);
        }
      });
      // Core hides the dock and blur when the Signature section is fully in view.
      // Recreate Framer spring FLIP (layout bottom ±40/±44px + compensating translateY).
      {
        const dockShell = document.querySelector('.framer-1bseqf8-container');
        const blurBar = document.querySelector('.framer-vbS42');
        const blurShell = document.querySelector('.framer-107yea0-container');
        const mobileNav = mobileNavs[0] || document.querySelector('nav.framer-SnlfX.framer-v-tn58k3, nav.framer-SnlfX.framer-v-y8gfhh');
        const desktopNav = document.querySelector('nav.framer-SnlfX[data-framer-name="Desktop Shown"], nav.framer-SnlfX[data-framer-name="Desktop Hidden"]')
          || document.querySelector('nav.framer-SnlfX.framer-v-1do0fo5, nav.framer-SnlfX.framer-v-1k9zstj');
        const signature = document.getElementById('signature');
        const mobileMq = window.matchMedia('(max-width: 809.98px)');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        // Exact easing sampled from Core Mobile Hidden ↔ Shown (400ms).
        const spring = 'linear(0 0%, 0.0275 2.56%, 0.0958 5.13%, 0.1878 7.69%, 0.2906 10.26%, 0.3953 12.82%, 0.496 15.38%, 0.5887 17.95%, 0.6714 20.51%, 0.7432 23.08%, 0.8041 25.64%, 0.8545 28.21%, 0.8955 30.77%, 0.9281 33.33%, 0.9534 35.9%, 0.9726 38.46%, 0.9867 41.03%, 0.9968 43.59%, 1.0037 46.15%, 1.008 48.72%, 1.0105 51.28%, 1.0116 53.85%, 1.0117 56.41%, 1.0112 58.97%, 1.0103 61.54%, 1.0091 64.1%, 1.0079 66.67%, 1.0067 69.23%, 1.0055 71.79%, 1.0045 74.36%, 1.0036 76.92%, 1.0028 79.49%, 1.0021 82.05%, 1.0015 84.62%, 1.0011 87.18%, 1.0007 89.74%, 1.0005 92.31%, 1 94.87%, 1 100%)';
        let hidden = false;
        let dockAnim = null;
        let dockLockUntil = 0;
        let signatureVisible = false;
        const activeNav = () => (mobileMq.matches ? mobileNav : desktopNav);
        const flipY = () => (mobileMq.matches ? 40 : 44);
        const container = () => activeNav()?.querySelector('.framer-15hxf9g');
        const applyBlurVariant = (off) => {
          if (!(blurBar instanceof HTMLElement)) return;
          blurBar.setAttribute('data-framer-name', off ? 'Hide' : 'Show');
          blurBar.classList.remove(off ? 'framer-v-1vxuc98' : 'framer-v-8y06zx');
          blurBar.classList.add(off ? 'framer-v-8y06zx' : 'framer-v-1vxuc98');
          if (blurShell instanceof HTMLElement) {
            blurShell.style.display = off ? 'none' : '';
            blurShell.style.pointerEvents = 'none';
          }
        };
        const applyVariant = (hide) => {
          const nav = activeNav();
          if (!nav) return;
          applyBlurVariant(hide);
          nav.inert = hide;
          if (mobileMq.matches) {
            if (hide) {
              nav.setAttribute('data-framer-name', 'Mobile Hidden');
              nav.classList.remove('framer-v-tn58k3');
              nav.classList.add('framer-v-y8gfhh');
            } else {
              nav.setAttribute('data-framer-name', 'Mobile Shown');
              nav.classList.remove('framer-v-y8gfhh');
              nav.classList.add('framer-v-tn58k3');
            }
          } else if (hide) {
            nav.setAttribute('data-framer-name', 'Desktop Hidden');
            nav.classList.remove('framer-v-1do0fo5');
            nav.classList.add('framer-v-1k9zstj');
          } else {
            nav.setAttribute('data-framer-name', 'Desktop Shown');
            nav.classList.remove('framer-v-1k9zstj');
            nav.classList.add('framer-v-1do0fo5');
          }
        };
        const settle = (el, hide) => {
          if (!(el instanceof HTMLElement)) return;
          applyBlurVariant(hide);
          if (hide) {
            el.style.opacity = '0';
            el.style.filter = 'blur(5px)';
            el.style.webkitFilter = 'blur(5px)';
            el.style.transform = 'translateX(-50%)';
            el.style.borderRadius = '5% / 25%';
            el.style.pointerEvents = 'none';
            if (dockShell instanceof HTMLElement) dockShell.style.pointerEvents = 'none';
          } else {
            el.style.opacity = '1';
            el.style.filter = 'blur(0px)';
            el.style.webkitFilter = 'blur(0px)';
            el.style.transform = 'none';
            el.style.borderRadius = '12px';
            el.style.pointerEvents = '';
            if (dockShell instanceof HTMLElement) dockShell.style.pointerEvents = '';
          }
        };
        const resetNav = (nav, isMobile) => {
          if (!nav) return;
          nav.inert = false;
          if (isMobile) {
            nav.setAttribute('data-framer-name', 'Mobile Shown');
            nav.classList.remove('framer-v-y8gfhh');
            nav.classList.add('framer-v-tn58k3');
          } else {
            nav.setAttribute('data-framer-name', 'Desktop Shown');
            nav.classList.remove('framer-v-1k9zstj');
            nav.classList.add('framer-v-1do0fo5');
          }
          settle(nav.querySelector('.framer-15hxf9g'), false);
        };
        const setDockHidden = (hide) => {
          const nav = activeNav();
          if (hide === hidden || !nav) return;
          // Never reverse mid-spring — cancel/restart thrash eats trackpad scroll.
          if (dockAnim || Date.now() < dockLockUntil) return;
          hidden = hide;
          const el = container();
          const dy = flipY();
          if (!(el instanceof HTMLElement)) {
            applyVariant(hide);
            return;
          }
          if (hide) {
            setExpanded(nav, false);
            // Drop hits immediately so opacity fade can't steal wheel/trackpad.
            el.style.pointerEvents = 'none';
            if (dockShell instanceof HTMLElement) dockShell.style.pointerEvents = 'none';
          }
          if (reduceMotion.matches) {
            applyVariant(hide);
            settle(el, hide);
            return;
          }
          // Core: swap variant (bottom ±40/±44px) then spring-compensate with translateY.
          applyVariant(hide);
          el.style.willChange = 'transform, opacity, filter';
          el.style.transformOrigin = '50% 50%';
          const anim = hide
            ? el.animate(
              [
                { opacity: 1, filter: 'blur(0px)', borderRadius: '12px', transform: 'translateX(-50%) translateY(' + (-dy) + 'px)' },
                { opacity: 0, filter: 'blur(5px)', borderRadius: '5% / 25%', transform: 'translateX(-50%) translateY(0px)' },
              ],
              { duration: 400, easing: spring, fill: 'forwards' },
            )
            : el.animate(
              [
                { opacity: 0, filter: 'blur(5px)', borderRadius: '5% / 25%', transform: 'translateY(' + dy + 'px)' },
                { opacity: 1, filter: 'blur(0px)', borderRadius: '12px', transform: 'translateY(0px)' },
              ],
              { duration: 400, easing: spring, fill: 'forwards' },
            );
          dockAnim = anim;
          anim.finished.then(() => {
            if (dockAnim !== anim) return;
            settle(el, hide);
            dockAnim = null;
            anim.cancel();
            el.style.willChange = 'transform';
            dockLockUntil = Date.now() + 180;
            // Re-evaluate after lock — rapid scroll can miss show/hide while animating.
            window.setTimeout(sync, 200);
          }).catch(() => {
            if (dockAnim === anim) dockAnim = null;
            window.setTimeout(sync, 50);
          });
        };
        const sync = () => setDockHidden(signatureVisible);
        const onBreakpoint = () => {
          if (dockAnim) {
            try { dockAnim.cancel(); } catch {}
            dockAnim = null;
          }
          dockLockUntil = 0;
          resetNav(mobileNav, true);
          resetNav(desktopNav, false);
          hidden = false;
          sync();
        };
        if (signature) {
          const observer = new IntersectionObserver(([entry]) => {
            signatureVisible = entry.isIntersecting && entry.intersectionRatio >= 1;
            sync();
          }, { threshold: 1 });
          observer.observe(signature);
        }
        mobileMq.addEventListener('change', onBreakpoint);
      }
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
</script>`
if (!html.includes('data-site-links="1"')) {
  html = html.replace('</body>', `${clickScript}\n</body>`)
}

// Swap Core Work mockups for real project screenshots (assets/work → /work/*.png).
for (const project of projects) {
  const id = project.coreImageId
  const local = project.image
  html = html.replace(
    new RegExp(
      `https://framerusercontent\\.com/images/${id}\\.png[^"'\\s]*`,
      'g',
    ),
    local,
  )
}

// Testimonials avatars (png/jpg ids from Core).
for (const item of testimonials) {
  if (!('coreImageId' in item) || !item.coreImageId) continue
  html = html.replace(
    new RegExp(
      `https://framerusercontent\\.com/images/${item.coreImageId}\\.(?:png|jpg)[^"'\\s]*`,
      'g',
    ),
    item.avatar,
  )
}

// Intro avatar: drop Framer resize query params + fix object-fit for the squircle mask.
html = html.replace(/\/avatar\.jpg\?[^"'\s]+/g, '/avatar.jpg')
html = html.replace(
  /(src="\/avatar\.jpg"[\s\S]*?style="[^"]*?)object-position:center;object-fit:fill/g,
  '$1object-fit:cover;object-position:center center',
)

// Testimonial quotes: replace Core muted gray token with solid near-black.
html = html.replaceAll(
  '--extracted-r6o4lv:var(--token-dc84b68b-ddd2-4ed0-8ba9-2bfc3673668d, rgb(126, 126, 126))',
  '--extracted-r6o4lv:#121212',
)

// Signature: Core scribble → filled cursive "Chin" (Dancing Script path).
{
  const chinPath = readFileSync(join(root, 'assets', 'signature-chin-path.txt'), 'utf8').trim()
  const chinPathEl =
    `<path d="${chinPath}" fill="var(--token-58507be5-8cf3-41b5-819b-33db1dcdd00c, rgb(18, 18, 18))" stroke="none" fill-rule="nonzero"/>`
  const next = html.replace(
    /(<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="100%" height="100%" viewBox="0 0 143 108">)\s*<path\b[^>]*>/,
    `$1${chinPathEl}`,
  )
  if (next === html) {
    console.warn('[patch] signature path not replaced')
  } else {
    html = next
  }
}

mkdirSync(outDir, { recursive: true })
writeFileSync(outFile, html)

const workOut = join(outDir, 'work')
mkdirSync(workOut, { recursive: true })
for (const project of projects) {
  const file = basename(project.image)
  copyFileSync(join(root, 'assets', 'work', file), join(workOut, file))
}

copyFileSync(join(root, 'assets', 'avatar.jpg'), join(outDir, 'avatar.jpg'))

const testimonialsOut = join(outDir, 'testimonials')
mkdirSync(testimonialsOut, { recursive: true })
for (const item of testimonials) {
  const file = basename(item.avatar)
  copyFileSync(join(root, 'assets', 'testimonials', file), join(testimonialsOut, file))
}

writeFileSync(join(outDir, 'robots.txt'), 'User-agent: *\nAllow: /\n')

console.log(`[patch] Core HTML + site.ts → ${outFile}`)
