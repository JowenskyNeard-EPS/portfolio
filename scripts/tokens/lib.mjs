import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { clampChroma, formatHex, rgb, wcagContrast } from 'culori'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '../..')

export const PATHS = {
  source: path.join(root, 'design-tokens/tokens.json'),
  contrast: path.join(root, 'design-tokens/contrast.json'),
  css: path.join(root, 'src/styles/tokens.generated.css'),
  ts: path.join(root, 'src/styles/tokens.generated.ts'),
  model: path.join(root, 'src/styles/tokenModel.generated.ts'),
  uiDir: path.join(root, 'src/components/ui'),
}

const PLACES = { lightness: 5, chroma: 5, hue: 2 }
const SRGB_TOLERANCE = 0.5 / 255
const THEME_ORDER = ['dark', 'light']
const HEADER =
  'GENERATED FILE. DO NOT EDIT. Source: design-tokens/tokens.json. Run `npm run tokens:build`.'

const readJson = (filePath) => JSON.parse(readFileSync(filePath, 'utf8'))

const round = (value, places) => Number(value.toFixed(places))

const formatNumber = (value, places) => String(round(value, places))

export const toHex = (color) => formatHex({ ...color, mode: 'oklch' })

export const isInSrgb = (color) => {
  const { r, g, b } = rgb({ ...color, mode: 'oklch' })
  return [r, g, b].every(
    (channel) => channel >= -SRGB_TOLERANCE && channel <= 1 + SRGB_TOLERANCE,
  )
}

const roundColor = ({ l, c, h }) => ({
  mode: 'oklch',
  l: round(l, PLACES.lightness),
  c: round(c, PLACES.chroma),
  h: round(h, PLACES.hue),
})

export const mapToGamut = (color) => {
  if (isInSrgb(color)) {
    return { color: roundColor(color), wasMapped: false }
  }
  const mapped = clampChroma({ ...color, mode: 'oklch' }, 'oklch', 'rgb')
  return { color: roundColor({ ...mapped, h: color.h }), wasMapped: true }
}

export const formatOklch = ({ l, c, h }) =>
  `oklch(${formatNumber(l, PLACES.lightness)} ${formatNumber(c, PLACES.chroma)} ${formatNumber(h, PLACES.hue)})`

const isAlias = (value) => typeof value === 'string' && /^\{.+\}$/.test(value)

const aliasPath = (value) => value.slice(1, -1)

const lookup = (tree, tokenPath) => {
  const token = tokenPath
    .split('.')
    .reduce((node, key) => (node === undefined ? node : node[key]), tree)
  if (token === undefined || token.$value === undefined) {
    throw new Error(`Token not found: ${tokenPath}`)
  }
  return token
}

const resolveIntent = (tree, tokenPath, visited = []) => {
  if (visited.includes(tokenPath)) {
    throw new Error(`Alias cycle: ${[...visited, tokenPath].join(' -> ')}`)
  }
  const { $value: value } = lookup(tree, tokenPath)
  if (isAlias(value)) {
    return resolveIntent(tree, aliasPath(value), [...visited, tokenPath])
  }
  const [l, c, h] = value.components
  return { mode: 'oklch', l, c, h }
}

const cssNameFor = (tokenPath) => {
  const [group, ...rest] = tokenPath.split('.')
  if (group === 'ramp') {
    return `--color-${rest.join('-')}`
  }
  return `--color-${rest[rest.length - 1]}`
}

const stepsOf = (group) =>
  Object.keys(group)
    .filter((key) => !key.startsWith('$'))
    .sort((first, second) => Number(first) - Number(second))

const buildRamps = (source) =>
  Object.keys(source.ramp)
    .filter((key) => !key.startsWith('$'))
    .flatMap((rampName) =>
      stepsOf(source.ramp[rampName]).map((step) => {
        const tokenPath = `ramp.${rampName}.${step}`
        const intent = resolveIntent(source, tokenPath)
        const { color, wasMapped } = mapToGamut(intent)
        return {
          path: tokenPath,
          ramp: rampName,
          step,
          cssName: cssNameFor(tokenPath),
          intent,
          color,
          hex: toHex(color),
          wasMapped,
        }
      }),
    )

const buildPalette = (source) =>
  Object.keys(source.palette)
    .filter((key) => !key.startsWith('$'))
    .map((name) => {
      const tokenPath = `palette.${name}`
      const token = source.palette[name]
      const { color, wasMapped } = mapToGamut(resolveIntent(source, tokenPath))
      return {
        path: tokenPath,
        name,
        cssName: cssNameFor(tokenPath),
        description: token.$description,
        isOverride: token.$extensions?.override === true,
        legacyHex: token.$extensions?.legacyHex,
        aliasTarget: isAlias(token.$value) ? aliasPath(token.$value) : undefined,
        color,
        hex: toHex(color),
        wasMapped,
      }
    })

const buildTheme = (source, themeName, colorByPath) =>
  Object.keys(source.theme[themeName])
    .filter((key) => !key.startsWith('$'))
    .map((role) => {
      const { $value: value } = source.theme[themeName][role]
      if (!isAlias(value)) {
        throw new Error(`theme.${themeName}.${role} must be an alias`)
      }
      const targetPath = aliasPath(value)
      const target = colorByPath.get(targetPath)
      if (target === undefined) {
        throw new Error(`theme.${themeName}.${role} points at ${targetPath}`)
      }
      return {
        role,
        cssName: `--color-${role}`,
        targetPath,
        targetCssName: target.cssName,
        hex: target.hex,
      }
    })

export const loadModel = () => {
  const source = readJson(PATHS.source)
  const ramps = buildRamps(source)
  const palette = buildPalette(source)
  const pinnedRamps = ramps.map((entry) => ({
    ...entry,
    pinnedTo: palette
      .filter((color) => color.aliasTarget === entry.path)
      .map((color) => color.name),
  }))
  const colorByPath = new Map(
    [...pinnedRamps, ...palette].map((entry) => [entry.path, entry]),
  )
  const themes = Object.fromEntries(
    THEME_ORDER.map((themeName) => [
      themeName,
      buildTheme(source, themeName, colorByPath),
    ]),
  )
  const { pairs } = readJson(PATHS.contrast)
  return { ramps: pinnedRamps, palette, themes, pairs }
}

const declarationLines = (entries, getValue) =>
  entries.map((entry) => `  ${entry.cssName}: ${getValue(entry)};`)

const rampLines = (model, rampName) =>
  declarationLines(
    model.ramps.filter((entry) => entry.ramp === rampName),
    (entry) => formatOklch(entry.color),
  )

const themeBlock = (selector, entries) => [
  `${selector} {`,
  ...declarationLines(entries, (entry) => `var(${entry.targetCssName})`),
  '}',
]

const rampNames = (model) => [...new Set(model.ramps.map((entry) => entry.ramp))]

const fallbackLines = (model) =>
  [...model.palette, ...model.ramps].map(
    (entry) => `    ${entry.cssName}: ${entry.hex};`,
  )

export const renderCss = (model) => {
  const lines = [
    `/* ${HEADER} */`,
    '',
    ':root {',
    '  /* Palette: fixed colors. Never flips per theme. */',
    ...declarationLines(model.palette, (entry) => formatOklch(entry.color)),
    '',
    '  /* Palette in sRGB hex, for consumers that cannot parse oklch (three.js). */',
    ...model.palette.map((entry) => `  ${entry.cssName}-srgb: ${entry.hex};`),
  ]
  rampNames(model).forEach((rampName) => {
    lines.push('', `  /* Ramp: ${rampName} */`, ...rampLines(model, rampName))
  })
  lines.push(
    '}',
    '',
    '/* Semantic roles: dark is the default theme. */',
    ...themeBlock(":root,\n[data-theme='dark']", model.themes.dark),
    '',
    ...themeBlock("[data-theme='light']", model.themes.light),
    '',
    '/* Browsers without oklch() get sRGB hex. */',
    '@supports not (color: oklch(0 0 0)) {',
    '  :root {',
    ...fallbackLines(model),
    '  }',
    '}',
    '',
  )
  return lines.join('\n')
}

const camelCase = (name) =>
  name.replace(/-([a-z])/g, (_match, letter) => letter.toUpperCase())

export const renderTs = (model) =>
  [
    `// ${HEADER}`,
    '',
    '/** Palette colors as sRGB hex, for code that cannot read CSS variables (OG image, console styles). */',
    'export const paletteHex = {',
    ...model.palette.map((entry) => `  ${camelCase(entry.name)}: '${entry.hex}',`),
    '} as const',
    '',
  ].join('\n')

export const getThemeColors = (model, themeName) =>
  Object.fromEntries(
    model.themes[themeName].map((entry) => [entry.role, entry.hex]),
  )

export const contrastRatio = (foregroundHex, backgroundHex) =>
  wcagContrast(foregroundHex, backgroundHex)

const toLinear = (channel) => channel ** 2.4

const apcaLuminance = (hex) => {
  const { r, g, b } = rgb(hex)
  const luminance =
    0.2126729 * toLinear(r) + 0.7151522 * toLinear(g) + 0.072175 * toLinear(b)
  return luminance < 0.022 ? luminance + (0.022 - luminance) ** 1.414 : luminance
}

/** APCA-W3 0.0.98G lightness contrast. Informational only; not a pass/fail input. */
export const apcaContrast = (foregroundHex, backgroundHex) => {
  const text = apcaLuminance(foregroundHex)
  const background = apcaLuminance(backgroundHex)
  if (Math.abs(background - text) < 0.0005) {
    return 0
  }
  if (background > text) {
    const sapc = (background ** 0.56 - text ** 0.57) * 1.14
    return sapc < 0.1 ? 0 : (sapc - 0.027) * 100
  }
  const sapc = (background ** 0.65 - text ** 0.62) * 1.14
  return sapc > -0.1 ? 0 : (sapc + 0.027) * 100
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

const oklchByCssName = (model) =>
  new Map(
    [...model.palette, ...model.ramps].map((entry) => [
      entry.cssName,
      formatOklch(entry.color),
    ]),
  )

/** Plain data for the Storybook color docs. Same model as the CSS, so the two cannot drift. */
export const buildTokenModel = (model) => {
  const oklchFor = oklchByCssName(model)
  return {
    ramps: model.ramps.map((entry) => ({
      ramp: entry.ramp,
      step: entry.step,
      cssName: entry.cssName,
      oklch: formatOklch(entry.color),
      hex: entry.hex,
      wasMapped: entry.wasMapped,
      pinnedTo: entry.pinnedTo,
    })),
    palette: model.palette.map((entry) => ({
      name: entry.name,
      cssName: entry.cssName,
      oklch: formatOklch(entry.color),
      hex: entry.hex,
      description: entry.description,
      wasMapped: entry.wasMapped,
    })),
    themes: Object.fromEntries(
      Object.entries(model.themes).map(([themeName, entries]) => [
        themeName,
        entries.map((entry) => ({
          role: entry.role,
          cssName: entry.cssName,
          targetCssName: entry.targetCssName,
          oklch: oklchFor.get(entry.targetCssName),
          hex: entry.hex,
        })),
      ]),
    ),
    contrast: measureContrast(model).map((result) => ({
      theme: result.theme,
      foreground: result.foreground,
      background: result.background,
      minimum: result.minimum,
      use: result.use,
      ratio: round(result.ratio, 2),
      apca: round(result.apca, 1),
      isPassing: result.isPassing,
    })),
  }
}

const MODEL_TYPES = `export type ThemeName = 'dark' | 'light'

export interface TokenRampStep {
  ramp: string
  step: string
  cssName: string
  oklch: string
  hex: string
  wasMapped: boolean
  pinnedTo: readonly string[]
}

export interface TokenPaletteColor {
  name: string
  cssName: string
  oklch: string
  hex: string
  description: string
  wasMapped: boolean
}

export interface TokenSemanticRole {
  role: string
  cssName: string
  targetCssName: string
  oklch: string
  hex: string
}

export interface TokenContrastResult {
  theme: ThemeName
  foreground: string
  background: string
  minimum: number
  use: string
  ratio: number
  apca: number
  isPassing: boolean
}`

const arrayLiteral = (items) =>
  ['[', ...items.map((item) => `  ${JSON.stringify(item)},`), ']'].join('\n')

const themesLiteral = (themes) =>
  [
    '{',
    ...Object.entries(themes).map(
      ([themeName, items]) =>
        `  ${themeName}: ${arrayLiteral(items).replace(/\n/g, '\n  ')},`,
    ),
    '}',
  ].join('\n')

export const renderTokenModel = (model) => {
  const data = buildTokenModel(model)
  return [
    `// ${HEADER}`,
    '',
    MODEL_TYPES,
    '',
    `export const tokenRamps: readonly TokenRampStep[] = ${arrayLiteral(data.ramps)}`,
    '',
    `export const tokenPalette: readonly TokenPaletteColor[] = ${arrayLiteral(data.palette)}`,
    '',
    `export const tokenThemes: Record<ThemeName, readonly TokenSemanticRole[]> = ${themesLiteral(data.themes)}`,
    '',
    `export const tokenContrast: readonly TokenContrastResult[] = ${arrayLiteral(data.contrast)}`,
    '',
  ].join('\n')
}
