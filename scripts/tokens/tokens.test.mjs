import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import {
  checkDrift,
  checkGamut,
  checkPalettePinned,
  checkRoundTrip,
  measureContrast,
} from './check.mjs'
import {
  PATHS,
  apcaContrast,
  buildTokenModel,
  contrastRatio,
  loadModel,
  renderCss,
  renderTokenModel,
} from './lib.mjs'

const model = loadModel()

test('every palette oklch value converts to its original hex', () => {
  assert.deepEqual(checkRoundTrip(model), [])
})

test('the seven legacy palette colors are present', () => {
  const names = model.palette.map((entry) => entry.name).sort()
  assert.deepEqual(names, [
    'ink',
    'mist',
    'on-signal',
    'paper',
    'signal',
    'text',
    'void',
  ])
})

test('every ramp step and palette color is inside sRGB', () => {
  assert.deepEqual(checkGamut(model), [])
})

test('palette colors are never altered by gamut mapping', () => {
  assert.deepEqual(checkPalettePinned(model), [])
})

test('every theme meets the required contrast pairs', () => {
  const failing = measureContrast(model).filter((result) => !result.isPassing)
  assert.deepEqual(failing, [])
})

test('generated files match the generator output', () => {
  assert.deepEqual(checkDrift(), [])
})

test('generated css has both themes and the oklch fallback', () => {
  const css = renderCss(model)
  assert.match(css, /\[data-theme='dark'\]/)
  assert.match(css, /\[data-theme='light'\]/)
  assert.match(css, /@supports not \(color: oklch\(0 0 0\)\)/)
})

test('wcag contrast matches known values', () => {
  assert.equal(contrastRatio('#000000', '#ffffff'), 21)
  assert.equal(contrastRatio('#777777', '#777777'), 1)
})

test('apca is signed by polarity and zero for equal colors', () => {
  assert.ok(apcaContrast('#000000', '#ffffff') > 100)
  assert.ok(apcaContrast('#ffffff', '#000000') < -100)
  assert.equal(apcaContrast('#777777', '#777777'), 0)
})

test('docs token model is written to the generated file', () => {
  assert.equal(readFileSync(PATHS.model, 'utf8'), renderTokenModel(model))
})

test('docs token model covers every ramp step, palette color and role', () => {
  const data = buildTokenModel(model)
  assert.equal(data.ramps.length, model.ramps.length)
  assert.equal(data.palette.length, model.palette.length)
  assert.deepEqual(Object.keys(data.themes), ['dark', 'light'])
  Object.values(data.themes).forEach((roles) =>
    assert.equal(roles.length, 7),
  )
})

test('docs token model hex values match the css fallback values', () => {
  const css = renderCss(model)
  buildTokenModel(model).ramps.forEach((step) => {
    assert.ok(
      css.includes(`${step.cssName}: ${step.hex};`),
      `${step.cssName} hex ${step.hex} missing from css fallback`,
    )
  })
})

test('docs token model marks the pinned ramp steps and mapped steps', () => {
  const { ramps } = buildTokenModel(model)
  const pinned = ramps
    .filter((step) => step.pinnedTo.length > 0)
    .map((step) => `${step.ramp}-${step.step}:${step.pinnedTo.join(',')}`)
  assert.deepEqual(pinned, [
    'neutral-100:paper',
    'neutral-400:mist',
    'neutral-900:ink',
    'neutral-950:void',
    'signal-300:signal',
  ])
  assert.ok(ramps.some((step) => step.wasMapped))
})

test('docs token model has one contrast result per pair and theme', () => {
  const { contrast } = buildTokenModel(model)
  assert.equal(contrast.length, model.pairs.length * 2)
  assert.ok(contrast.every((result) => result.isPassing))
})
