import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.join(__dirname, '..', 'public')
const svgPath = path.join(publicDir, 'favicon.svg')

const svg = await readFile(svgPath)

const png180 = await sharp(svg).resize(180, 180).png().toBuffer()
await writeFile(path.join(publicDir, 'apple-touch-icon.png'), png180)

const icoBuffer = await sharp(svg)
  .resize(32, 32)
  .png()
  .toBuffer()

await writeFile(path.join(publicDir, 'favicon.ico'), icoBuffer)
