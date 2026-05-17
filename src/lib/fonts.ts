import localFont from 'next/font/local'

/**
 * Stand-in faces until licensed fonts are added to public/fonts/.
 * Swap src paths to Editorial New, Söhne, and Departure Mono when available.
 */
export const fontDisplay = localFont({
  // TODO: replace with public/fonts/ path when licensed fonts are added
  src: '../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2',
  variable: '--font-display',
  display: 'swap',
  preload: true,
  fallback: ['Georgia', 'Times New Roman', 'serif'],
})

export const fontSans = localFont({
  // TODO: replace with public/fonts/ path when licensed fonts are added
  src: '../../node_modules/@fontsource-variable/inter/files/inter-latin-standard-normal.woff2',
  variable: '--font-sans',
  display: 'swap',
  preload: false,
  fallback: ['system-ui', 'Helvetica Neue', 'sans-serif'],
})

export const fontMono = localFont({
  // TODO: replace with public/fonts/ path when licensed fonts are added
  src: '../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2',
  variable: '--font-mono',
  display: 'swap',
  preload: false,
  fallback: ['ui-monospace', 'Menlo', 'monospace'],
})

export const fontVariables = [
  fontDisplay.variable,
  fontSans.variable,
  fontMono.variable,
].join(' ')
