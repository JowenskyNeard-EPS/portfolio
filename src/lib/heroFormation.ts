type HeroFormationListener = () => void

let formation = 0
let shapeMode: 0 | 1 = 0
const listeners = new Set<HeroFormationListener>()

const notify = (): void => {
  listeners.forEach((listener) => {
    listener()
  })
}

export const getHeroFormation = (): number => formation

export const getHeroShapeMode = (): 0 | 1 => shapeMode

export const setHeroFormation = (value: number, mode?: 0 | 1): void => {
  formation = Math.max(0, Math.min(1, value))

  if (mode !== undefined) {
    shapeMode = mode
  }

  notify()
}

export const subscribeHeroFormation = (
  listener: HeroFormationListener,
): (() => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
