import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  checkDrift,
  checkGamut,
  checkPalettePinned,
  checkRoundTrip,
  measureContrast,
} from './check.mjs'
import { apcaContrast, contrastRatio, loadModel, renderCss } from './lib.mjs'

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
