import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'

import {
  checkDrift,
  checkUiTokenUsage,
  findUiTokenViolations,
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
    assert.equal(roles.length, 8),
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

const violationKinds = (source) =>
  findUiTokenViolations(source).map((violation) =>
    violation.replace(/^line \d+: /, ''),
  )

test('ui guard flags every palette name', () => {
  const names = ['void', 'ink', 'paper', 'mist', 'signal', 'on-signal', 'text']
  names.forEach((name) => {
    assert.deepEqual(violationKinds(`a { color: var(--color-${name}); }`), [
      `palette name \`--color-${name}\``,
    ])
  })
})

test('ui guard flags ramp steps and srgb siblings', () => {
  assert.deepEqual(violationKinds('a { color: var(--color-neutral-500); }'), [
    'ramp step `--color-neutral-500`',
  ])
  assert.deepEqual(violationKinds('a { color: var(--color-signal-800); }'), [
    'ramp step `--color-signal-800`',
  ])
  assert.equal(violationKinds('a { color: var(--color-paper-srgb); }').length, 1)
})

test('ui guard flags raw hex and color functions', () => {
  assert.equal(violationKinds('a { color: #fff; }').length, 1)
  assert.equal(violationKinds('a { color: #A1B2C3; }').length, 1)
  assert.equal(violationKinds('a { color: #a1b2c3dd; }').length, 1)
  assert.equal(violationKinds('a { color: rgb(0 0 0); }').length, 1)
  assert.equal(violationKinds('a { color: rgba(0, 0, 0, 0.5); }').length, 1)
  assert.equal(violationKinds('a { color: hsl(10 20% 30%); }').length, 1)
  assert.equal(violationKinds('a { color: oklch(0.5 0.1 20); }').length, 1)
})

test('ui guard allows semantic tokens, color-mix and comments', () => {
  const source = [
    '/* --color-signal and #fff in a comment */',
    'a {',
    '  color: var(--color-on-surface);',
    '  background: var(--color-surface-raised);',
    '  border-color: var(--color-border);',
    '  outline: 2px solid var(--color-focus);',
    '  fill: color-mix(in srgb, var(--color-accent) 8%, transparent);',
    '}',
  ].join('\n')
  assert.deepEqual(findUiTokenViolations(source), [])
})

test('ui guard reports the line number', () => {
  assert.deepEqual(findUiTokenViolations('a {}\nb { color: #fff; }'), [
    'line 2: raw hex `#fff`',
  ])
})

test('ui guard scans nested css files in a directory', () => {
  const directory = mkdtempSync(path.join(tmpdir(), 'ui-guard-'))
  try {
    mkdirSync(path.join(directory, 'nested'))
    writeFileSync(path.join(directory, 'Ok.module.css'), 'a { color: var(--color-accent); }')
    writeFileSync(path.join(directory, 'nested', 'Bad.module.css'), 'a { color: #fff; }')
    const violations = checkUiTokenUsage(directory)
    assert.equal(violations.length, 1)
    assert.match(violations[0], /Bad\.module\.css line 1: raw hex/)
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})

test('every css module under src/components/ui uses semantic tokens only', () => {
  assert.deepEqual(checkUiTokenUsage(), [])
})

test('focus role exists in both themes and has contrast pairs', () => {
  Object.values(buildTokenModel(model).themes).forEach((roles) =>
    assert.ok(roles.some((entry) => entry.role === 'focus')),
  )
  const focusPairs = model.pairs.filter((pair) => pair.foreground === 'focus')
  assert.deepEqual(
    focusPairs.map((pair) => [pair.background, pair.minimum]),
    [
      ['surface', 3],
      ['surface-raised', 3],
    ],
  )
})

test('disclosure motion constants match the css motion tokens', () => {
  const tokensCss = readFileSync(
    path.join(PATHS.uiDir, '../../styles/tokens.css'),
    'utf8',
  )
  const motion = readFileSync(
    path.join(PATHS.uiDir, 'disclosureMotion.ts'),
    'utf8',
  )
  const cssBezier = (name) =>
    tokensCss
      .match(new RegExp(`--ease-${name}: cubic-bezier\\(([^)]+)\\)`))[1]
      .split(',')
      .map(Number)
  const tsBezier = (name) =>
    motion
      .match(new RegExp(`EASE_${name} = \\[([^\\]]+)\\]`))[1]
      .split(',')
      .map(Number)
  const cssMilliseconds = Number(
    tokensCss.match(/--duration-fast: (\d+)ms/)[1],
  )
  const tsSeconds = Number(
    motion.match(/DURATION_FAST_SECONDS = ([\d.]+)/)[1],
  )
  assert.deepEqual(tsBezier('ENTER'), cssBezier('enter'))
  assert.deepEqual(tsBezier('EXIT'), cssBezier('exit'))
  assert.equal(tsSeconds * 1000, cssMilliseconds)
})
