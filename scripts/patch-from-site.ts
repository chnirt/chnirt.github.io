import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  EMAIL,
  experience,
  personalHighlight,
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
  ['How to think like both a designer & engineer', p2?.title ?? p0.title],
  ['UI Performance', p0.title],
  ['How AI is changing my workflow', p1.title],
  ['Design tokens 101', p3?.title ?? p2.title],
  ['Hello world', p4?.title ?? 'Open to remote roles'],
  [
    'In my spare time, I enjoy listening to music and taking photos with my Leica M6',
    profile.personal,
  ],
  ['Luna', personalHighlight.title],
  ['Pascal Schumacher, Echo Collective', personalHighlight.subtitle],
  ['Most replayed this month', personalHighlight.note],
  ['Listen on Spotify', personalHighlight.cta],
  ['Shot with Leica M6', `Shipped from ${profile.location}`],
  ['See more on IG', 'See more on GitHub'],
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

// STACK: rebuild marquee lists + desktop "Stack Logos" row (Core hides ticker on desktop).
{
  const items = stack
    .map((item) => {
      const src = stackIconDataUri(item.icon)
      return `<li style="width:40px;height:40px;flex-shrink:0"><a href="${item.href}" target="_blank" rel="noopener noreferrer" title="${esc(item.label)}" aria-label="${esc(item.label)}" style="display:block;width:40px;height:40px"><img src="${src}" alt="${esc(item.label)}" width="40" height="40" decoding="async" style="width:100%;height:100%;object-fit:contain;display:block;padding:4px;box-sizing:border-box"/></a></li>`
    })
    .join('')
  const ul = `<ul data-site-stack="1" style="display:flex;width:max-content;height:100%;max-height:100%;place-items:center;margin:0;padding:0;list-style-type:none;gap:24px;position:relative;flex-direction:row">${items}</ul>`
  const desktopRow = `<div class="framer-tq7zp6 hidden-erki3y" data-framer-name="Stack Logos" data-site-stack-desktop="1"><div style="display:flex;width:100%;height:40px;overflow:hidden;-webkit-mask-image:linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 7.5%, rgba(0,0,0,1) 92.5%, rgba(0,0,0,0) 100%);mask-image:linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 7.5%, rgba(0,0,0,1) 92.5%, rgba(0,0,0,0) 100%)"><div style="display:flex;width:max-content">${ul}${ul}</div></div></div>`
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
@keyframes site-stack-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-100%); }
}
@keyframes site-stack-marquee-half {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
#stack section {
  opacity: 1 !important;
}
#stack section ul[data-site-stack="1"] {
  width: max-content !important;
  max-width: none !important;
  flex-shrink: 0 !important;
  will-change: transform;
  animation: site-stack-marquee 45s linear infinite;
}
#stack [data-site-stack-desktop="1"] {
  display: flex !important;
  align-items: center;
  width: 100%;
  min-height: 40px;
}
#stack [data-site-stack-desktop="1"] ul[data-site-stack="1"] {
  animation: none;
}
#stack [data-site-stack-desktop="1"] > div > div {
  animation: site-stack-marquee-half 45s linear infinite;
  will-change: transform;
}
#stack [data-site-stack="1"] a:hover img {
  opacity: 0.75;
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

mkdirSync(outDir, { recursive: true })
writeFileSync(outFile, html)

const workOut = join(outDir, 'work')
mkdirSync(workOut, { recursive: true })
for (const project of projects) {
  const file = basename(project.image)
  copyFileSync(join(root, 'assets', 'work', file), join(workOut, file))
}

copyFileSync(join(root, 'assets', 'avatar.jpg'), join(outDir, 'avatar.jpg'))

try {
  copyFileSync(join(root, 'sites', 'core.framer.media', 'robots.txt'), join(outDir, 'robots.txt'))
} catch {
  // optional
}

console.log(`[patch] Core HTML + site.ts → ${outFile}`)
