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
} from '../src/data/site.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = join(root, 'sites', 'index.html')
const outDir = join(root, 'patched')
const outFile = join(outDir, 'index.html')

const OLD_AVATAR = 'https://framerusercontent.com/images/HlR3damh8kKyI7i14lkzWGxts.png'

function faviconDataUri(name: string) {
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
  const img = `<img src="${src}" alt="" width="20" height="20" decoding="async" style="width:100%;height:100%;object-fit:contain;border-radius:5px;background:${bg};display:block"/>`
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

// STACK: curated static row (desktop + mobile ticker slots).
{
  const items = stack
    .map((item) => {
      const src = stackIconDataUri(item.icon)
      return `<li style="width:40px;height:40px;flex-shrink:0"><a href="${item.href}" target="_blank" rel="noopener noreferrer" title="${esc(item.label)}" aria-label="${esc(item.label)}" style="display:block;width:40px;height:40px"><img src="${src}" alt="${esc(item.label)}" width="40" height="40" decoding="async" style="width:100%;height:100%;object-fit:contain;display:block;padding:4px;box-sizing:border-box"/></a></li>`
    })
    .join('')
  const ul = `<ul data-site-stack="1">${items}</ul>`
  const desktopRow = `<div class="framer-tq7zp6 hidden-erki3y" data-framer-name="Stack Logos" data-site-stack-desktop="1">${ul}</div>`
  const stackSec = html.match(/id="stack"[\s\S]*?id="ventures"/)
  if (stackSec) {
    let sec = stackSec[0]
    sec = sec.replace(/<ul\b[^>]*>[\s\S]*?<\/ul>/g, ul)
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
    const grooveImg = `<img src="${faviconDataUri(profile.company.favicon)}" alt="" width="20" height="20" decoding="async" style="width:100%;height:100%;object-fit:contain;border-radius:5px;background:#111111;display:block"/>`
    sec = sec.replace(
      /<img src="data:image\/png;base64,[^"]+" alt="" width="20" height="20" decoding="async" style="width:100%;height:100%;object-fit:contain;border-radius:5px;background:[^"]+;display:block"\/>/g,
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

// Disable Framer client hydration — it reverts SSR content to the Jacob demo
// and our previous MutationObserver rewriter fought it until the tab froze.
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

// Hide template chrome + keep Work frames visible without Framer appear JS.
const siteCss = `<style data-site-chrome="hide">
#__framer-badge-container,
a.__framer-badge,
nav.framer-SnlfX,
.framer-15hxf9g,
.framer-17gcras,
.framer-1bb5m64,
.framer-107yea0-container,
.framer-vbS42,
a.framer-lc5qj1,
a[href*="lemonsqueezy.com"],
a[data-framer-name*="Remix"],
a[href*="framer.com/projects/new"],
a[href*="Become an affiliate"],
a[title*="Create a free website with Framer"] {
  display: none !important;
}
[data-framer-appear-id] {
  opacity: 1 !important;
  transform: none !important;
}
#stack section {
  opacity: 1 !important;
}
#stack ul[data-site-stack="1"] {
  display: flex !important;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  width: 100% !important;
  max-width: 100% !important;
  margin: 0;
  padding: 0;
  list-style: none;
  animation: none !important;
  transform: none !important;
}
#stack [data-site-stack-desktop="1"] {
  display: flex !important;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 40px;
}
#stack [data-site-stack="1"] a:hover img {
  opacity: 0.75;
}
#testimonials .framer-VOJNL {
  gap: 10px !important;
}
/* Width driven by JS spring (expand/collapse) — no CSS width transition fight */
#testimonials .framer-VOJNL [class*="-container"] {
  flex: 0 0 auto !important;
  overflow: hidden;
  will-change: width;
  border-radius: 16px;
}
/* Card follows container width → inactive gets real right border; content stays 390 layout */
#testimonials .framer-9Ad2P {
  cursor: pointer !important;
  transition: filter 0.45s ease, opacity 0.45s ease, width 0.01s linear;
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
  #testimonials .framer-VOJNL [class*="-container"],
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
[data-framer-name="Work Image"] {
  aspect-ratio: 1.20968 / 1 !important;
  height: auto !important;
  width: min(300px, 100%) !important;
  max-width: 300px;
}
[data-framer-name="Work Image"] [data-framer-background-image-wrapper],
[data-framer-name="Work Image"] [data-framer-background-image-wrapper] > img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover;
}
/* Tall work shots — pin to top so the UI chrome stays visible */
img[src*="/work/cya-dist.png"],
img[src*="/work/chinchinbooth.png"] {
  object-position: top center !important;
}
[data-framer-name="Work Image"] > div,
[data-framer-name="Interactive"] .framer-13wibe0 {
  height: 100% !important;
  min-height: 180px !important;
  flex: 1 1 auto !important;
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

// One-shot click wiring only — no MutationObserver (that froze the tab).
const projectByImage = Object.fromEntries(projects.map((p) => [p.image, p.href]))
const ventureHrefs = ventures.map((v) => v.href)
const experienceHrefs = experience.map((e) => ('href' in e ? e.href : undefined))
const clickScript = `<script data-site-links="1">
(() => {
  const projectByImage = ${JSON.stringify(projectByImage)};
  const ventures = ${JSON.stringify(ventureHrefs)};
  const experience = ${JSON.stringify(experienceHrefs)};
  const open = (href) => { if (href) window.open(href, '_blank', 'noopener'); };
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
  const wire = () => {
    tickClock();
    setInterval(tickClock, 1000);
    // Match by screenshot path so breakpoint duplicates / DOM order can't mis-map.
    for (const img of document.querySelectorAll('#work img[src^="/work/"]')) {
      const href = projectByImage[img.getAttribute('src') || ''];
      if (!href) continue;
      const card = img.closest('[data-framer-name="Work Image"]') || img.closest('a') || img;
      card.style.cursor = 'pointer';
      card.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); open(href); });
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
      const activeW = 390;
      const gap = 10;
      let raf = 0;
      const motion = wraps.map((wrap) => ({
        x: wrap.getBoundingClientRect().width || activeW,
        v: 0,
      }));

      const layoutWidths = (index) => {
        const n = wraps.length;
        const total = desk.clientWidth || 608;
        const inactiveW = Math.max(64, (total - activeW - gap * (n - 1)) / Math.max(1, n - 1));
        return wraps.map((_, i) => (i === index ? activeW : inactiveW));
      };

      const applyWidths = (widths) => {
        wraps.forEach((wrap, i) => {
          const w = Math.max(0, widths[i]);
          wrap.style.flex = '0 0 auto';
          wrap.style.width = w + 'px';
          wrap.style.minWidth = w + 'px';
          wrap.style.maxWidth = w + 'px';
        });
      };

      const paintCards = (index) => {
        cards.forEach((card, i) => {
          const on = i === index;
          const person = people[i];
          card.setAttribute('data-framer-name', on ? 'Active' : 'Inactive');
          card.classList.toggle('framer-v-1t7h6vn', on);
          card.classList.toggle('framer-v-etlxe2', !on);
          card.style.filter = on ? 'grayscale(0)' : 'grayscale(1)';
          card.style.webkitFilter = on ? 'grayscale(0)' : 'grayscale(1)';
          card.style.opacity = on ? '1' : '0.4';
          card.style.cursor = 'pointer';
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

      const springTo = (targets) => {
        cancelAnimationFrame(raf);
        const stiffness = 140;
        const damping = 22;
        const dt = 1 / 60;
        const tick = () => {
          let settled = true;
          const widths = motion.map((m, i) => {
            const dest = targets[i];
            const force = -stiffness * (m.x - dest) - damping * m.v;
            m.v += force * dt;
            m.x += m.v * dt;
            if (Math.abs(m.x - dest) > 0.4 || Math.abs(m.v) > 0.4) settled = false;
            return m.x;
          });
          applyWidths(widths);
          if (settled) {
            motion.forEach((m, i) => { m.x = targets[i]; m.v = 0; });
            applyWidths(targets);
            raf = 0;
            return;
          }
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      };

      const setActive = (index, animate = true) => {
        if (index < 0 || index >= wraps.length) return;
        current = index;
        for (const v of variantByIndex) desk.classList.remove(v);
        desk.classList.add(variantByIndex[index] || variantByIndex[0]);
        desk.setAttribute('data-framer-name', '#' + (index + 1));
        const widths = layoutWidths(index);
        paintCards(index);
        if (!animate) {
          cancelAnimationFrame(raf);
          raf = 0;
          motion.forEach((m, i) => { m.x = widths[i]; m.v = 0; });
          applyWidths(widths);
          return;
        }
        springTo(widths);
      };

      cards.forEach((card, i) => {
        // Hover expands (desktop); click still opens LinkedIn when already active,
        // and expands on tap for touch devices.
        card.addEventListener('pointerenter', (e) => {
          if (e.pointerType === 'touch') return;
          if (i !== current) setActive(i, true);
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
          setActive(i, true);
        });
      });
      setActive(current >= 0 ? current : 0, false);
      let resizeTimer = 0;
      window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => setActive(current, false), 120);
      });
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

// Tall work shots — keep the top of the UI in frame.
html = html.replace(
  /(src="\/work\/(?:cya-dist|chinchinbooth)\.png"[\s\S]*?style="[^"]*?)object-position:center(?: center)?/g,
  '$1object-position:top center',
)

// Testimonial quotes: replace Core muted gray token with solid near-black.
html = html.replaceAll(
  '--extracted-r6o4lv:var(--token-dc84b68b-ddd2-4ed0-8ba9-2bfc3673668d, rgb(126, 126, 126))',
  '--extracted-r6o4lv:#121212',
)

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

try {
  copyFileSync(join(root, 'sites', 'core.framer.media', 'robots.txt'), join(outDir, 'robots.txt'))
} catch {
  // optional
}

console.log(`[patch] Core HTML + site.ts → ${outFile}`)
