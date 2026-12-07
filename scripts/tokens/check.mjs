import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  PATHS,
  isInSrgb,
  loadModel,
  measureContrast,
  renderCss,
  renderTokenModel,
  renderTs,
  toHex,
} from './lib.mjs'

export { measureContrast }

export const checkRoundTrip = (model) =>
  model.palette
    .filter((entry) => toHex(entry.color) !== entry.legacyHex)
    .map(
      (entry) =>
        `${entry.cssName}: oklch gives ${toHex(entry.color)}, expected ${entry.legacyHex}`,
    )

export const checkGamut = (model) =>
  [...model.palette, ...model.ramps]
    .filter((entry) => !isInSrgb(entry.color))
    .map((entry) => `${entry.cssName}: outside sRGB after gamut mapping`)

export const checkPalettePinned = (model) =>
  model.palette
    .filter((entry) => entry.wasMapped)
    .map((entry) => `${entry.cssName}: palette color needed gamut mapping`)

export const checkDrift = () => {
  const model = loadModel()
  const outputs = [
    [PATHS.css, renderCss(model)],
    [PATHS.ts, renderTs(model)],
    [PATHS.model, renderTokenModel(model)],
  ]
  return outputs
    .filter(([filePath, expected]) => readFileSync(filePath, 'utf8') !== expected)
    .map(
      ([filePath]) =>
        `${path.relative(process.cwd(), filePath)} is stale, run npm run tokens:build`,
    )
}

const PALETTE_NAME_PATTERN =
  /--color-(?:void|ink|paper|mist|signal|on-signal|text)(?![a-z0-9_]|-\d)/gi
const RAMP_STEP_PATTERN = /--color-(?:neutral|signal)-\d+/g
const HEX_PATTERN = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi
const COLOR_FUNCTION_PATTERN =
  /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/gi

const UI_RULES = [
  ['palette name', PALETTE_NAME_PATTERN],
  ['ramp step', RAMP_STEP_PATTERN],
  ['raw hex', HEX_PATTERN],
  ['raw color function', COLOR_FUNCTION_PATTERN],
]

const blankComments = (source) =>
  source.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '))

/** Returns "line N: kind `match`" for each non-semantic color reference in a CSS source. */
export const findUiTokenViolations = (source) => {
  const lines = blankComments(source).split('\n')
  return lines.flatMap((line, index) =>
    UI_RULES.flatMap(([kind, pattern]) =>
      [...line.matchAll(pattern)].map(
        (match) => `line ${index + 1}: ${kind} \`${match[0]}\``,
      ),
    ),
  )
}

const listCssFiles = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      return listCssFiles(entryPath)
    }
    return entry.name.endsWith('.css') ? [entryPath] : []
  })

export const checkUiTokenUsage = (directory = PATHS.uiDir) =>
  listCssFiles(directory).flatMap((filePath) =>
    findUiTokenViolations(readFileSync(filePath, 'utf8')).map(
      (violation) => `${path.relative(process.cwd(), filePath)} ${violation}`,
    ),
  )

const printContrastTable = (results) => {
  const rows = results.map((result) => ({
    theme: result.theme,
    pair: `${result.foreground} on ${result.background}`,
    colors: `${result.foregroundHex} / ${result.backgroundHex}`,
    min: result.minimum,
    wcag: result.ratio.toFixed(2),
    'apca Lc (info)': result.apca.toFixed(1),
    result: result.isPassing ? 'pass' : 'FAIL',
  }))
  console.table(rows)
}

const printFailures = (title, failures) => {
  if (failures.length === 0) {
    return
  }
  console.error(`${title}:`)
  failures.forEach((failure) => console.error(`  ${failure}`))
}

export const runChecks = () => {
  const model = loadModel()
  const contrastResults = measureContrast(model)
  const failures = {
    'Round trip': checkRoundTrip(model),
    Gamut: [...checkGamut(model), ...checkPalettePinned(model)],
    Drift: checkDrift(),
    'UI token usage': checkUiTokenUsage(),
    Contrast: contrastResults
      .filter((result) => !result.isPassing)
      .map(
        (result) =>
          `${result.theme}: ${result.foreground} on ${result.background} is ${result.ratio.toFixed(2)}, needs ${result.minimum}`,
      ),
  }
  return { contrastResults, failures }
}

const isMain = process.argv[1] === fileURLToPath(import.meta.url)

if (isMain) {
  const { contrastResults, failures } = runChecks()
  printContrastTable(contrastResults)
  console.log(
    `UI token usage: ${listCssFiles(PATHS.uiDir).length} css files, ${failures['UI token usage'].length} violation(s)`,
  )
  Object.entries(failures).forEach(([title, list]) => printFailures(title, list))
  const failureCount = Object.values(failures).reduce(
    (total, list) => total + list.length,
    0,
  )
  console.log(failureCount === 0 ? 'tokens: all checks passed' : `tokens: ${failureCount} failure(s)`)
  process.exit(failureCount === 0 ? 0 : 1)
}
