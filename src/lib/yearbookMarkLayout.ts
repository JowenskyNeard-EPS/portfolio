const MAX_LINES = 3
const MIN_FONT_SIZE = 12
const MAX_FONT_SIZE = 160
export const MARK_LINE_GAP = 1.15

export interface MarkLayout {
  lines: string[]
  fontSize: number
}

const measureWidth = (
  text: string,
  fontSize: number,
  fontFamily: string,
): number => {
  if (typeof document === 'undefined') {
    return text.length * fontSize * 0.55
  }
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) {
    return text.length * fontSize * 0.55
  }
  context.font = `500 ${fontSize}px ${fontFamily}`
  return context.measureText(text).width
}

const wrapWords = (
  words: string[],
  fontSize: number,
  fontFamily: string,
  maxWidth: number,
): string[] | null => {
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const candidate = current === '' ? word : `${current} ${word}`
    if (measureWidth(candidate, fontSize, fontFamily) <= maxWidth) {
      current = candidate
      continue
    }
    if (current === '') {
      return null
    }
    lines.push(current)
    current = word
    if (lines.length === MAX_LINES) {
      return null
    }
    if (measureWidth(word, fontSize, fontFamily) > maxWidth) {
      return null
    }
  }

  if (current !== '') {
    lines.push(current)
  }
  return lines.length <= MAX_LINES ? lines : null
}

/** Largest font where every word fits the width and all lines fit the height. */
export const layoutMarkLines = (
  text: string,
  maxWidth: number,
  maxHeight: number,
  fontFamily: string,
): MarkLayout => {
  const words = text.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) {
    return { lines: [''], fontSize: MIN_FONT_SIZE }
  }

  let low = MIN_FONT_SIZE
  let high = MAX_FONT_SIZE
  let best: MarkLayout = { lines: words, fontSize: MIN_FONT_SIZE }

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    const lines = wrapWords(words, mid, fontFamily, maxWidth)
    const fitsHeight =
      lines !== null && lines.length * mid * MARK_LINE_GAP <= maxHeight
    if (lines && fitsHeight) {
      best = { lines, fontSize: mid }
      low = mid + 1
    } else {
      high = mid - 1
    }
  }

  return best
}

/** Waxing moon terminator path inside a unit circle centered at cx, cy. */
export const moonTerminatorPath = (
  cx: number,
  cy: number,
  radius: number,
  illuminated: number,
): string => {
  const fraction = Math.min(1, Math.max(0, illuminated))
  const offset = radius * (1 - 2 * fraction)
  const sweep = fraction >= 0.5 ? 1 : 0
  return [
    `M ${cx} ${cy - radius}`,
    `A ${radius} ${radius} 0 0 1 ${cx} ${cy + radius}`,
    `A ${Math.abs(offset) || 0.001} ${radius} 0 0 ${sweep} ${cx} ${cy - radius}`,
    'Z',
  ].join(' ')
}
