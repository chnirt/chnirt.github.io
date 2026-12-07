#!/usr/bin/env node
/**
 * Download Core Framer + Google font files into assets/fonts/
 * and write a URL → /fonts/... map for the patcher.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const html = readFileSync(join(root, 'sites', 'index.html'), 'utf8')
const outDir = join(root, 'assets', 'fonts')
mkdirSync(outDir, { recursive: true })

const urls = [
  ...html.matchAll(
    /https:\/\/(?:framerusercontent\.com\/assets|fonts\.gstatic\.com)\/[^"'\\\s)]+\.woff2?/g,
  ),
].map((m) => m[0])
const unique = [...new Set(urls)]

function localName(url) {
  if (url.includes('fonts.gstatic.com')) {
    const hash = createHash('sha1').update(url).digest('hex').slice(0, 10)
    const base = url.split('/').pop() || 'font.woff2'
    return `gstatic-${hash}-${base}`
  }
  return url.split('/').pop() || 'font.woff2'
}

const map = {}
let ok = 0
let skip = 0
let fail = 0

for (const url of unique) {
  const name = localName(url)
  const dest = join(outDir, name)
  map[url] = `/fonts/${name}`
  if (existsSync(dest)) {
    skip += 1
    continue
  }
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; font-fetch/1.0)' },
      redirect: 'follow',
    })
    if (!res.ok) throw new Error(`${res.status}`)
    const buf = Buffer.from(await res.arrayBuffer())
    writeFileSync(dest, buf)
    console.log(`[ok] ${name} (${buf.length}b)`)
    ok += 1
  } catch (err) {
    console.warn(`[fail] ${url}`, err.message || err)
    fail += 1
  }
}

writeFileSync(join(outDir, 'map.json'), JSON.stringify(map, null, 2))
console.log(`[fonts] ok=${ok} skip=${skip} fail=${fail} total=${unique.length}`)
if (fail) process.exitCode = 1
