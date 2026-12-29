import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('out')
const distDir = path.resolve('dist')

if (!fs.existsSync(outDir)) {
  console.error('Expected Next.js static export directory "out" was not found.')
  process.exit(1)
}

fs.rmSync(distDir, { recursive: true, force: true })
fs.cpSync(outDir, distDir, { recursive: true })
console.log('Static Cloudflare Pages bundle copied to ./dist')
