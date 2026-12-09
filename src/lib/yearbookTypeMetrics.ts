/**
 * Vertical metrics of the faces loaded in src/lib/fonts.ts, as a share of font
 * size. Update them when those faces change.
 * Display, Newsreader: 2000 upm, ascent 1470, cap height 1340.
 * Sans, Inter: 2048 upm, ascent 1984, descent 494, cap height 1490.
 */
export const DISPLAY_ASCENT = 1470 / 2000
export const DISPLAY_CAP_HEIGHT = 1340 / 2000

const SANS_ASCENT = 1984 / 2048
const SANS_DESCENT = 494 / 2048
const SANS_CAP_HEIGHT = 1490 / 2048

/** Matches --leading-body. */
const BODY_LEADING = 1.75

/** Cap top of the first line of body text, below the top of its line box. */
export const SANS_CAP_TOP =
  (BODY_LEADING - SANS_ASCENT - SANS_DESCENT) / 2 + SANS_ASCENT - SANS_CAP_HEIGHT
