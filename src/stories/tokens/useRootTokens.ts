import { useEffect, useState } from 'react'

export type TokenMap = Record<string, string>

const collectRootTokenNames = (): string[] => {
  const names = new Set<string>()

  Array.from(document.styleSheets).forEach((sheet) => {
    const rules = Array.from(sheet.cssRules)

    rules.forEach((rule) => {
      if (!(rule instanceof CSSStyleRule) || rule.selectorText !== ':root') {
        return
      }

      Array.from(rule.style).forEach((property) => {
        if (property.startsWith('--')) {
          names.add(property)
        }
      })
    })
  })

  return Array.from(names)
}

export const useRootTokens = (): TokenMap => {
  const [tokens, setTokens] = useState<TokenMap>({})

  useEffect(() => {
    const computed = getComputedStyle(document.documentElement)
    const next: TokenMap = {}

    collectRootTokenNames().forEach((name) => {
      next[name] = computed.getPropertyValue(name).trim()
    })

    setTokens(next)
  }, [])

  return tokens
}
