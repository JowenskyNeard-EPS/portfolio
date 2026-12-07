import { tokenThemes, type ThemeName } from '@/styles/tokenModel.generated'

export const getRoleHex = (theme: ThemeName, role: string): string => {
  const entry = tokenThemes[theme].find((candidate) => candidate.role === role)
  if (entry === undefined) {
    throw new Error(`Missing semantic role: ${role}`)
  }
  return entry.hex
}
