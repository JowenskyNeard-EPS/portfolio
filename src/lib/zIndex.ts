export const Z = {
  base: 0,
  raised: 10,
  overlay: 20,
  header: 20,
  modal: 30,
  cursor: 40,
  toast: 50,
} as const

export type ZIndex = (typeof Z)[keyof typeof Z]
