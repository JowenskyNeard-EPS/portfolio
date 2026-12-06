export type Rng = () => number

export const SCENE_SEED = 0x5c1e0a7

export const TERRAIN_SEED_OFFSET = 11
export const OAK_SEED_OFFSET = 23
export const MOSS_SEED_OFFSET = 47
export const RIPPLE_SEED_OFFSET = 61
export const LANTERN_SEED_OFFSET = 73
export const STAR_SEED_OFFSET = 89
export const CLOUD_SEED_OFFSET = 97
export const BIRD_SEED_OFFSET = 101

export const createRng = (seed: number): Rng => {
  let state = seed >>> 0

  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let mixed = Math.imul(state ^ (state >>> 15), state | 1)
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61)
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

export const createSceneRng = (seedOffset: number): Rng => {
  return createRng(SCENE_SEED + seedOffset)
}
