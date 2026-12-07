import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  PATHS,
  apcaContrast,
  contrastRatio,
  getThemeColors,
  isInSrgb,
  loadModel,
  renderCss,
  renderTs,
  toHex,
} from './lib.mjs'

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
  ]
  return outputs
    .filter(([filePath, expected]) => readFileSync(filePath, 'utf8') !== expected)
    .map(
      ([filePath]) =>
        `${path.relative(process.cwd(), filePath)} is stale, run npm run tokens:build`,
    )
}

export const measureContrast = (model) =>
  Object.keys(model.themes).flatMap((themeName) => {
    const colors = getThemeColors(model, themeName)
    return model.pairs.map((pair) => {
      const foreground = colors[pair.foreground]
      const background = colors[pair.background]
      const ratio = contrastRatio(foreground, background)
      return {
        theme: themeName,
        foreground: pair.foreground,
        background: pair.background,
        foregroundHex: foreground,
        backgroundHex: background,
        minimum: pair.minimum,
        use: pair.use,
        ratio,
        apca: apcaContrast(foreground, background),
        isPassing: ratio >= pair.minimum,
      }
    })
  })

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
  Object.entries(failures).forEach(([title, list]) => printFailures(title, list))
  const failureCount = Object.values(failures).reduce(
    (total, list) => total + list.length,
    0,
  )
  console.log(failureCount === 0 ? 'tokens: all checks passed' : `tokens: ${failureCount} failure(s)`)
  process.exit(failureCount === 0 ? 0 : 1)
}
