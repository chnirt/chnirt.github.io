#!/usr/bin/env node
/**
 * Fetch company favicons/logos into assets/company/{id}.png
 * Usage: node scripts/fetch-favicons.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'assets', 'company')
mkdirSync(outDir, { recursive: true })

const targets = [
  {
    id: 'groove',
    // Official wordmark SVG → cropped G mark lives in assets/company/groove.svg (preferred by patch).
    urls: [
      'https://cdn.groovetechnology.com/wp-content/themes/zikzag/img/groove-technology-logo-black.svg',
      'https://media.licdn.com/dms/image/v2/D560BAQHatjrtKKxPeg/company-logo_200_200/company-logo_200_200/0/1729849707459/groove_technology_logo?e=2147483647&v=beta&t=jvgbVxesKY29MSWrpNhnCUlxgkY6WqE1cE6fetckZTk',
      'https://cdn.groovetechnology.com/wp-content/uploads/2020/07/favicon.png',
      'https://www.google.com/s2/favicons?domain=groovetechnology.com&sz=128',
    ],
  },
  {
    id: 'vietmoney',
    urls: [
      'https://vietmoney.vn/wp-content/uploads/2025/06/cropped-5-Points-Process-Puzzle-Infographic-Graph-1-1-192x192.png',
      'https://www.google.com/s2/favicons?domain=vietmoney.vn&sz=128',
      'https://icons.duckduckgo.com/ip3/vietmoney.vn.ico',
    ],
  },
  {
    id: 'urbanos',
    urls: [
      'https://media.licdn.com/dms/image/v2/C4E0BAQG-BnoCfX4ljg/company-logo_200_200/company-logo_200_200/0/1630630843733?e=2147483647&v=beta&t=E4uNyQsdL6GNTdfTQgNdyFRAAJfFFc00IMgfpPGXQe8',
      'https://www.google.com/s2/favicons?domain=urbanos.com&sz=128',
    ],
  },
  {
    id: 'moorr',
    urls: [
      'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5c/a2/eb/5ca2eba0-7a50-a54e-1826-5efcecc653ae/AppIcon-0-0-1x_U007emarketing-0-9-0-85-220.png/512x512bb.jpg',
      'https://www.google.com/s2/favicons?domain=moorr.com.au&sz=128',
    ],
  },
  {
    id: 'marketplus',
    urls: [
      'https://www.google.com/s2/favicons?domain=marketbaseplus.com&sz=128',
      'https://icons.duckduckgo.com/ip3/marketbaseplus.com.ico',
    ],
  },
  {
    id: 'ghomehr',
    urls: [
      'https://ghomehr.groovetechnology.com/favicon.ico',
      'https://www.google.com/s2/favicons?domain=ghomehr.groovetechnology.com&sz=128',
    ],
  },
]

async function fetchBytes(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; favicon-fetch/1.0)' },
    redirect: 'follow',
  })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return Buffer.from(await res.arrayBuffer())
}

function looksLikeImage(buf) {
  return (
    buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) ||
    buf.subarray(0, 2).equals(Buffer.from([0xff, 0xd8])) ||
    buf.subarray(0, 3).toString() === 'GIF' ||
    buf.subarray(0, 4).toString() === 'RIFF'
  )
}

/** Prefer sharp marks — skip classic 16×16 favicon crumbs. */
function pngSize(buf) {
  if (!buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return null
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) }
}

for (const target of targets) {
  let saved = false
  for (const url of target.urls) {
    try {
      const buf = await fetchBytes(url)
      if (!looksLikeImage(buf)) {
        console.warn(`[skip] ${target.id} not image: ${url}`)
        continue
      }
      const size = pngSize(buf)
      if (size && Math.min(size.w, size.h) < 32) {
        console.warn(`[skip] ${target.id} too small ${size.w}×${size.h}: ${url}`)
        continue
      }
      // LinkedIn / App Store often return JPEG — keep bytes; patch mime-sniffs.
      if (buf.length < 800 && !size) {
        console.warn(`[skip] ${target.id} tiny payload ${buf.length}b: ${url}`)
        continue
      }
      const out = join(outDir, `${target.id}.png`)
      writeFileSync(out, buf)
      console.log(`[ok] ${target.id} ← ${url} (${buf.length}b${size ? ` ${size.w}×${size.h}` : ''})`)
      saved = true
      break
    } catch (err) {
      console.warn(`[fail] ${target.id}`, err.message || err)
    }
  }
  if (!saved) console.error(`[missing] ${target.id}`)
}
