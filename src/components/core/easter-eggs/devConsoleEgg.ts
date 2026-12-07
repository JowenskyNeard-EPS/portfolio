import { personal } from '@/content/personal'
import { paletteHex } from '@/styles/tokens.generated'

let hasLogged = false

const getGithubPath = (): string => {
  try {
    const url = new URL(personal.github)
    return url.pathname.replace(/^\//, '')
  } catch {
    return personal.github
  }
}

export const logDevConsoleEgg = (): void => {
  if (process.env.NODE_ENV !== 'production' || hasLogged) {
    return
  }

  hasLogged = true

  const githubPath = getGithubPath()

  // eslint-disable-next-line no-console -- intentional easter egg for DevTools visitors
  console.log(
    '%c╔════════════════════════════════╗\n' +
      '║  oh. you\'re one of those.      ║\n' +
      '║                                ║\n' +
      '║  since you\'re here:            ║\n' +
      `║  github.com/${githubPath}         ║\n` +
      '║                                ║\n' +
      '║  built with obsession.         ║\n' +
      '╚════════════════════════════════╝',
    `color: ${paletteHex.signal}; background: ${paletteHex.void}; font-family: monospace; font-size: 12px; line-height: 1.6; padding: 8px;`,
  )
}
