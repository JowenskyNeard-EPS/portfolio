import {
  DRAW_DURATION,
  MAX_DRAW_DELTA,
  SKIP_DURATION,
} from '@/components/sections/hero/scene/drawOnTimeline'
import type { SceneDrawUniform } from '@/types/scene'

const easeOutCubic = (amount: number): number => {
  const remaining = 1 - amount
  return 1 - remaining * remaining * remaining
}

export class DrawClock {
  readonly uniform: SceneDrawUniform
  onComplete: (() => void) | null = null

  private isSkipping = false
  private skipElapsed = 0
  private skipStartValue = 0

  constructor(isComplete: boolean) {
    this.uniform = { value: isComplete ? DRAW_DURATION : 0 }
  }

  get isComplete(): boolean {
    return this.uniform.value >= DRAW_DURATION
  }

  advance(delta: number): void {
    if (this.isComplete) {
      return
    }

    const step = Math.min(delta, MAX_DRAW_DELTA)

    if (!this.isSkipping) {
      this.setValue(this.uniform.value + step)
      return
    }

    this.skipElapsed += step

    if (this.skipElapsed >= SKIP_DURATION) {
      this.setValue(DRAW_DURATION)
      return
    }

    const amount = easeOutCubic(this.skipElapsed / SKIP_DURATION)
    this.setValue(
      this.skipStartValue + (DRAW_DURATION - this.skipStartValue) * amount,
    )
  }

  skip(): void {
    if (this.isSkipping || this.isComplete) {
      return
    }

    this.isSkipping = true
    this.skipElapsed = 0
    this.skipStartValue = this.uniform.value
  }

  finish(): void {
    if (this.isComplete) {
      return
    }

    this.setValue(DRAW_DURATION)
  }

  private setValue(value: number): void {
    this.uniform.value = Math.min(DRAW_DURATION, value)

    if (this.isComplete && this.onComplete) {
      this.onComplete()
    }
  }
}
