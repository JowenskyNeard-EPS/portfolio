// GENERATED FILE. DO NOT EDIT. Source: design-tokens/tokens.json. Run `npm run tokens:build`.

export type ThemeName = 'dark' | 'light'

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
}

export const tokenRamps: readonly TokenRampStep[] = [
  {"ramp":"neutral","step":"50","cssName":"--color-neutral-50","oklch":"oklch(0.985 0.003 80.72)","hex":"#fbfaf8","wasMapped":false,"pinnedTo":[]},
  {"ramp":"neutral","step":"100","cssName":"--color-neutral-100","oklch":"oklch(0.96208 0.00739 80.72)","hex":"#f5f2ed","wasMapped":false,"pinnedTo":["paper"]},
  {"ramp":"neutral","step":"200","cssName":"--color-neutral-200","oklch":"oklch(0.905 0.0085 80.72)","hex":"#e2dfd9","wasMapped":false,"pinnedTo":[]},
  {"ramp":"neutral","step":"300","cssName":"--color-neutral-300","oklch":"oklch(0.81 0.004 80.72)","hex":"#c2c1be","wasMapped":false,"pinnedTo":[]},
  {"ramp":"neutral","step":"400","cssName":"--color-neutral-400","oklch":"oklch(0.68622 0 80.72)","hex":"#9a9a9a","wasMapped":false,"pinnedTo":["mist"]},
  {"ramp":"neutral","step":"500","cssName":"--color-neutral-500","oklch":"oklch(0.56 0 80.72)","hex":"#747474","wasMapped":false,"pinnedTo":[]},
  {"ramp":"neutral","step":"600","cssName":"--color-neutral-600","oklch":"oklch(0.45 0 80.72)","hex":"#555555","wasMapped":false,"pinnedTo":[]},
  {"ramp":"neutral","step":"700","cssName":"--color-neutral-700","oklch":"oklch(0.34 0 80.72)","hex":"#383838","wasMapped":false,"pinnedTo":[]},
  {"ramp":"neutral","step":"800","cssName":"--color-neutral-800","oklch":"oklch(0.235 0 80.72)","hex":"#1e1e1e","wasMapped":false,"pinnedTo":[]},
  {"ramp":"neutral","step":"900","cssName":"--color-neutral-900","oklch":"oklch(0.14479 0 80.72)","hex":"#0a0a0a","wasMapped":false,"pinnedTo":["ink"]},
  {"ramp":"neutral","step":"950","cssName":"--color-neutral-950","oklch":"oklch(0.11492 0 80.72)","hex":"#050505","wasMapped":false,"pinnedTo":["void"]},
  {"ramp":"signal","step":"50","cssName":"--color-signal-50","oklch":"oklch(0.975 0.05 123.98)","hex":"#f0fdd9","wasMapped":false,"pinnedTo":[]},
  {"ramp":"signal","step":"100","cssName":"--color-signal-100","oklch":"oklch(0.965 0.09 123.98)","hex":"#e7ffbb","wasMapped":false,"pinnedTo":[]},
  {"ramp":"signal","step":"200","cssName":"--color-signal-200","oklch":"oklch(0.95 0.14356 123.98)","hex":"#daff90","wasMapped":true,"pinnedTo":[]},
  {"ramp":"signal","step":"300","cssName":"--color-signal-300","oklch":"oklch(0.92812 0.23036 123.98)","hex":"#c8ff00","wasMapped":false,"pinnedTo":["signal"]},
  {"ramp":"signal","step":"400","cssName":"--color-signal-400","oklch":"oklch(0.87 0.21592 123.98)","hex":"#b7ea00","wasMapped":true,"pinnedTo":[]},
  {"ramp":"signal","step":"500","cssName":"--color-signal-500","oklch":"oklch(0.79 0.19607 123.98)","hex":"#a1ce00","wasMapped":true,"pinnedTo":[]},
  {"ramp":"signal","step":"600","cssName":"--color-signal-600","oklch":"oklch(0.69 0.17 123.98)","hex":"#86ac06","wasMapped":false,"pinnedTo":[]},
  {"ramp":"signal","step":"700","cssName":"--color-signal-700","oklch":"oklch(0.58 0.14 123.98)","hex":"#69870d","wasMapped":false,"pinnedTo":[]},
  {"ramp":"signal","step":"800","cssName":"--color-signal-800","oklch":"oklch(0.47 0.11 123.98)","hex":"#4e640e","wasMapped":false,"pinnedTo":[]},
  {"ramp":"signal","step":"900","cssName":"--color-signal-900","oklch":"oklch(0.37 0.08 123.98)","hex":"#37460f","wasMapped":false,"pinnedTo":[]},
  {"ramp":"signal","step":"950","cssName":"--color-signal-950","oklch":"oklch(0.28 0.06 123.98)","hex":"#232e08","wasMapped":false,"pinnedTo":[]},
]

export const tokenPalette: readonly TokenPaletteColor[] = [
  {"name":"void","cssName":"--color-void","oklch":"oklch(0.11492 0 80.72)","hex":"#050505","description":"Page background.","wasMapped":false},
  {"name":"ink","cssName":"--color-ink","oklch":"oklch(0.14479 0 80.72)","hex":"#0a0a0a","description":"Raised dark surface.","wasMapped":false},
  {"name":"paper","cssName":"--color-paper","oklch":"oklch(0.96208 0.00739 80.72)","hex":"#f5f2ed","description":"Warm off-white. Read by the hero scene.","wasMapped":false},
  {"name":"mist","cssName":"--color-mist","oklch":"oklch(0.68622 0 80.72)","hex":"#9a9a9a","description":"Muted gray. Read by the hero scene.","wasMapped":false},
  {"name":"signal","cssName":"--color-signal","oklch":"oklch(0.92812 0.23036 123.98)","hex":"#c8ff00","description":"Lime accent. Read by the hero scene.","wasMapped":false},
  {"name":"on-signal","cssName":"--color-on-signal","oklch":"oklch(0.11492 0 80.72)","hex":"#050505","description":"Text on signal.","wasMapped":false},
  {"name":"text","cssName":"--color-text","oklch":"oklch(0.92878 0.01068 106.61)","hex":"#e8e8e0","description":"Override, not a ramp step: legacy body text, hue 106.61 differs from the neutral ramp hue 80.72. Kept for pixel parity.","wasMapped":false},
]

export const tokenThemes: Record<ThemeName, readonly TokenSemanticRole[]> = {
  dark: [
    {"role":"surface","cssName":"--color-surface","targetCssName":"--color-void","oklch":"oklch(0.11492 0 80.72)","hex":"#050505"},
    {"role":"surface-raised","cssName":"--color-surface-raised","targetCssName":"--color-ink","oklch":"oklch(0.14479 0 80.72)","hex":"#0a0a0a"},
    {"role":"on-surface","cssName":"--color-on-surface","targetCssName":"--color-text","oklch":"oklch(0.92878 0.01068 106.61)","hex":"#e8e8e0"},
    {"role":"on-surface-muted","cssName":"--color-on-surface-muted","targetCssName":"--color-mist","oklch":"oklch(0.68622 0 80.72)","hex":"#9a9a9a"},
    {"role":"border","cssName":"--color-border","targetCssName":"--color-mist","oklch":"oklch(0.68622 0 80.72)","hex":"#9a9a9a"},
    {"role":"accent","cssName":"--color-accent","targetCssName":"--color-signal","oklch":"oklch(0.92812 0.23036 123.98)","hex":"#c8ff00"},
    {"role":"on-accent","cssName":"--color-on-accent","targetCssName":"--color-on-signal","oklch":"oklch(0.11492 0 80.72)","hex":"#050505"},
    {"role":"focus","cssName":"--color-focus","targetCssName":"--color-signal","oklch":"oklch(0.92812 0.23036 123.98)","hex":"#c8ff00"},
  ],
  light: [
    {"role":"surface","cssName":"--color-surface","targetCssName":"--color-neutral-100","oklch":"oklch(0.96208 0.00739 80.72)","hex":"#f5f2ed"},
    {"role":"surface-raised","cssName":"--color-surface-raised","targetCssName":"--color-neutral-50","oklch":"oklch(0.985 0.003 80.72)","hex":"#fbfaf8"},
    {"role":"on-surface","cssName":"--color-on-surface","targetCssName":"--color-neutral-900","oklch":"oklch(0.14479 0 80.72)","hex":"#0a0a0a"},
    {"role":"on-surface-muted","cssName":"--color-on-surface-muted","targetCssName":"--color-neutral-600","oklch":"oklch(0.45 0 80.72)","hex":"#555555"},
    {"role":"border","cssName":"--color-border","targetCssName":"--color-neutral-500","oklch":"oklch(0.56 0 80.72)","hex":"#747474"},
    {"role":"accent","cssName":"--color-accent","targetCssName":"--color-signal-800","oklch":"oklch(0.47 0.11 123.98)","hex":"#4e640e"},
    {"role":"on-accent","cssName":"--color-on-accent","targetCssName":"--color-neutral-50","oklch":"oklch(0.985 0.003 80.72)","hex":"#fbfaf8"},
    {"role":"focus","cssName":"--color-focus","targetCssName":"--color-signal-800","oklch":"oklch(0.47 0.11 123.98)","hex":"#4e640e"},
  ],
}

export const tokenContrast: readonly TokenContrastResult[] = [
  {"theme":"dark","foreground":"on-surface","background":"surface","minimum":4.5,"use":"text","ratio":16.55,"apca":-92.5,"isPassing":true},
  {"theme":"dark","foreground":"on-surface","background":"surface-raised","minimum":4.5,"use":"text","ratio":16.07,"apca":-92.4,"isPassing":true},
  {"theme":"dark","foreground":"on-surface-muted","background":"surface","minimum":4.5,"use":"text","ratio":7.24,"apca":-47.7,"isPassing":true},
  {"theme":"dark","foreground":"on-surface-muted","background":"surface-raised","minimum":4.5,"use":"text","ratio":7.04,"apca":-47.6,"isPassing":true},
  {"theme":"dark","foreground":"accent","background":"surface","minimum":4.5,"use":"text","ratio":17.24,"apca":-95.7,"isPassing":true},
  {"theme":"dark","foreground":"on-accent","background":"accent","minimum":4.5,"use":"text","ratio":17.24,"apca":95,"isPassing":true},
  {"theme":"dark","foreground":"border","background":"surface","minimum":3,"use":"ui","ratio":7.24,"apca":-47.7,"isPassing":true},
  {"theme":"dark","foreground":"focus","background":"surface","minimum":3,"use":"ui","ratio":17.24,"apca":-95.7,"isPassing":true},
  {"theme":"dark","foreground":"focus","background":"surface-raised","minimum":3,"use":"ui","ratio":16.74,"apca":-95.6,"isPassing":true},
  {"theme":"light","foreground":"on-surface","background":"surface","minimum":4.5,"use":"text","ratio":17.73,"apca":98.3,"isPassing":true},
  {"theme":"light","foreground":"on-surface","background":"surface-raised","minimum":4.5,"use":"text","ratio":18.98,"apca":102.9,"isPassing":true},
  {"theme":"light","foreground":"on-surface-muted","background":"surface","minimum":4.5,"use":"text","ratio":6.68,"apca":78.4,"isPassing":true},
  {"theme":"light","foreground":"on-surface-muted","background":"surface-raised","minimum":4.5,"use":"text","ratio":7.15,"apca":83,"isPassing":true},
  {"theme":"light","foreground":"accent","background":"surface","minimum":4.5,"use":"text","ratio":5.96,"apca":75.2,"isPassing":true},
  {"theme":"light","foreground":"on-accent","background":"accent","minimum":4.5,"use":"text","ratio":6.38,"apca":-84.5,"isPassing":true},
  {"theme":"light","foreground":"border","background":"surface","minimum":3,"use":"ui","ratio":4.19,"apca":64.9,"isPassing":true},
  {"theme":"light","foreground":"focus","background":"surface","minimum":3,"use":"ui","ratio":5.96,"apca":75.2,"isPassing":true},
  {"theme":"light","foreground":"focus","background":"surface-raised","minimum":3,"use":"ui","ratio":6.38,"apca":79.8,"isPassing":true},
]
