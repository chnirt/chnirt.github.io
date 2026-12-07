import { execSync } from 'node:child_process'
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))
const patched = resolve(root, 'patched/index.html')
const workDir = resolve(root, 'assets/work')
const avatarFile = resolve(root, 'assets/avatar.jpg')

function patchCore() {
  execSync('node --experimental-strip-types --no-warnings scripts/patch-from-site.ts', {
    cwd: root,
    stdio: 'inherit',
  })
}

/**
 * Root Vite page = exact Core HTML from sites/
 * Content = src/data/site.ts
 * Screenshots = assets/work → /work/*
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
          if (!existsSync(avatarFile)) {
            res.statusCode = 404
            res.end('missing avatar')
            return
          }
          res.statusCode = 200
          res.setHeader('Content-Type', 'image/jpeg')
          res.setHeader('Cache-Control', 'no-store')
          createReadStream(avatarFile).pipe(res)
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

        const file = join(workDir, name)
        if (!existsSync(file) || !statSync(file).isFile()) {
          res.statusCode = 404
          res.end(`missing ${name}`)
          return
        }

        res.statusCode = 200
        res.setHeader('Content-Type', 'image/png')
        res.setHeader('Cache-Control', 'no-store')
        createReadStream(file).pipe(res)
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
        file.includes('assets/avatar')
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
