import { BufferGeometry, Float32BufferAttribute } from 'three'

export class LineBuffer {
  private readonly positions: number[] = []
  private readonly colors: number[] = []
  private readonly reveals: number[] = []
  private readonly indices: number[] = []

  addVertex(
    x: number,
    y: number,
    z: number,
    alpha: number,
    reveal = 0,
  ): number {
    this.positions.push(x, y, z)
    this.colors.push(1, 1, 1, alpha)
    this.reveals.push(reveal)
    return this.positions.length / 3 - 1
  }

  addSegment(startIndex: number, endIndex: number): void {
    this.indices.push(startIndex, endIndex)
  }

  remapReveals(getReveal: (reveal: number) => number): void {
    for (let index = 0; index < this.reveals.length; index += 1) {
      this.reveals[index] = getReveal(this.reveals[index])
    }
  }

  toGeometry(): BufferGeometry {
    const geometry = new BufferGeometry()
    geometry.setAttribute(
      'position',
      new Float32BufferAttribute(this.positions, 3),
    )
    geometry.setAttribute('color', new Float32BufferAttribute(this.colors, 4))
    geometry.setAttribute(
      'aReveal',
      new Float32BufferAttribute(this.reveals, 1),
    )
    geometry.setIndex(this.indices)
    return geometry
  }
}
