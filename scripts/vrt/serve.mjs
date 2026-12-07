import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve, sep } from 'node:path'

const PORT = Number(process.env.VRT_PORT ?? 6106)
const HOST = '127.0.0.1'
const ROOT = resolve(process.env.VRT_ROOT ?? 'storybook-static')

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.map': 'application/json; charset=utf-8',
}

const resolveFilePath = async (urlPath) => {
  const relativePath = normalize(decodeURIComponent(urlPath)).replace(/^[/\\]+/, '')
  const candidate = join(ROOT, relativePath)
  if (candidate !== ROOT && !candidate.startsWith(ROOT + sep)) return null

  const info = await stat(candidate).catch(() => null)
  if (info?.isFile()) return candidate
  if (info?.isDirectory()) {
    const indexPath = join(candidate, 'index.html')
    const indexInfo = await stat(indexPath).catch(() => null)
    if (indexInfo?.isFile()) return indexPath
  }
  return null
}

const handleRequest = async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }

  const { pathname } = new URL(request.url ?? '/', `http://${HOST}`)
  const filePath = await resolveFilePath(pathname).catch(() => null)
  if (filePath === null) {
    response.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found')
    return
  }

  response.writeHead(200, {
    'Content-Type': MIME_TYPES[extname(filePath)] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
  })
  if (request.method === 'HEAD') {
    response.end()
    return
  }
  createReadStream(filePath).pipe(response)
}

const rootInfo = await stat(ROOT).catch(() => null)
if (!rootInfo?.isDirectory()) {
  console.error(`Missing ${ROOT}. Run "npm run storybook:build" first.`)
  process.exit(1)
}

createServer(handleRequest).listen(PORT, HOST, () => {
  console.log(`Serving ${ROOT} at http://${HOST}:${PORT}`)
})
