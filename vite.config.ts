import { execSync } from 'node:child_process'
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))
const patched = resolve(root, 'patched/index.html')
const workDir = resolve(root, 'assets/work')
const testimonialsDir = resolve(root, 'assets/testimonials')
const personalDir = resolve(root, 'assets/personal')
const fontsDir = resolve(root, 'assets/fonts')
const avatarFile = resolve(root, 'assets/avatar.jpg')

function patchCore() {
  execSync('node --experimental-strip-types --no-warnings scripts/patch-from-site.ts', {
    cwd: root,
    stdio: 'inherit',
  })
}

function serveAsset(file: string, contentType: string, res: import('http').ServerResponse) {
  if (!existsSync(file) || !statSync(file).isFile()) {
    res.statusCode = 404
    res.end('missing')
    return true
  }
  res.statusCode = 200
  res.setHeader('Content-Type', contentType)
  res.setHeader('Cache-Control', 'no-store')
  createReadStream(file).pipe(res)
  return true
}

/**
 * Root Vite page = exact Core HTML from sites/
 * Content = src/data/site.ts
 * Screenshots = assets/work → /work/*
 * Testimonials = assets/testimonials → /testimonials/*
 * Avatar = assets/avatar.jpg → /avatar.jpg
 */
function coreFromSitesPlugin(): Plugin {
  return {
    name: 'core-from-sites',
    configureServer(server) {
      patchCore()

      server.middlewares.use((req, res, next) => {
        const raw = req.url?.split('?')[0] ?? ''

        if (raw === '/avatar.jpg') {
          serveAsset(avatarFile, 'image/jpeg', res)
          return
        }

        if (raw.startsWith('/testimonials/')) {
          const name = decodeURIComponent(raw.slice('/testimonials/'.length))
          if (!name || name.includes('..') || name.includes('/')) {
            res.statusCode = 400
            res.end('bad path')
            return
          }
          const file = join(testimonialsDir, name)
          const type = name.endsWith('.png') ? 'image/png' : 'image/jpeg'
          serveAsset(file, type, res)
          return
        }

        if (raw.startsWith('/personal/')) {
          const name = decodeURIComponent(raw.slice('/personal/'.length))
          if (!name || name.includes('..') || name.includes('/')) {
            res.statusCode = 400
            res.end('bad path')
            return
          }
          const file = join(personalDir, name)
          const type = name.endsWith('.png') ? 'image/png' : 'image/jpeg'
          serveAsset(file, type, res)
          return
        }

        if (raw.startsWith('/fonts/')) {
          const name = decodeURIComponent(raw.slice('/fonts/'.length))
          if (!name || name.includes('..') || name.includes('/')) {
            res.statusCode = 400
            res.end('bad path')
            return
          }
          const file = join(fontsDir, name)
          const type = name.endsWith('.woff') ? 'font/woff' : 'font/woff2'
          serveAsset(file, type, res)
          return
        }

        if (!raw.startsWith('/work/')) {
          next()
          return
        }

        const name = decodeURIComponent(raw.slice('/work/'.length))
        if (!name || name.includes('..') || name.includes('/')) {
          res.statusCode = 400
          res.end('bad path')
          return
        }

        serveAsset(join(workDir, name), 'image/png', res)
      })

      return () => {
        server.middlewares.use((req, res, next) => {
          const url = req.url?.split('?')[0] ?? ''
          if (url !== '/' && url !== '/index.html') {
            next()
            return
          }
          res.statusCode = 200
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.setHeader('Cache-Control', 'no-store')
          res.end(readFileSync(patched, 'utf8'))
        })
      }
    },
    handleHotUpdate({ file, server }) {
      if (
        file.includes('site.ts') ||
        file.includes('sites/index.html') ||
        file.includes('assets/work') ||
        file.includes('assets/avatar') ||
        file.includes('assets/testimonials') ||
        file.includes('assets/personal')
      ) {
        patchCore()
        server.ws.send({ type: 'full-reload' })
      }
    },
  }
}

export default defineConfig({
  plugins: [coreFromSitesPlugin()],
  base: '/',
  publicDir: false,
  appType: 'custom',
  server: {
    host: '127.0.0.1',
    port: 5200,
    strictPort: true,
  },
})
