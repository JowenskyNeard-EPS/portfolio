import { spawnSync } from 'node:child_process'
import { readFileSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const MODES = ['test', 'update']
const SNAPSHOT_DIR = resolve('tests/vrt/__snapshots__')

const mode = process.argv[2] ?? 'test'
if (!MODES.includes(mode)) {
  console.error(`Unknown mode "${mode}". Use one of: ${MODES.join(', ')}.`)
  process.exit(1)
}

const packageJson = JSON.parse(readFileSync('package.json', 'utf8'))
const version = packageJson.devDependencies['@playwright/test']
if (!/^\d+\.\d+\.\d+$/.test(version)) {
  console.error(`@playwright/test must be pinned exactly, found "${version}".`)
  process.exit(1)
}

/** Same image tag as the visual job in .github/workflows/ci.yml. */
const image = `mcr.microsoft.com/playwright:v${version}-noble`

const playwrightArgs = ['playwright', 'test']
if (mode === 'update') {
  rmSync(SNAPSHOT_DIR, { recursive: true, force: true })
  playwrightArgs.push('--update-snapshots')
}

// amd64 matches the x64 GitHub runner, so Apple silicon hosts get the same pixels.
const dockerArgs = [
  'run',
  '--rm',
  '--platform',
  'linux/amd64',
  '--ipc=host',
  '--volume',
  `${process.cwd()}:/work`,
  '--workdir',
  '/work',
  '--env',
  'CI=1',
  image,
  'npx',
  ...playwrightArgs,
]

const result = spawnSync('docker', dockerArgs, { stdio: 'inherit' })
process.exit(result.status ?? 1)
