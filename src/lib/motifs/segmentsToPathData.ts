import type { PathSegment } from '@/types/motif'

type RoundedPoint = [number, number]

export const formatPathNumber = (value: number, precision: number): string => {
  const rounded = Number(value.toFixed(precision))
  return String(rounded === 0 ? 0 : rounded)
}

const isSamePoint = (first: RoundedPoint, second: RoundedPoint): boolean => {
  return first[0] === second[0] && first[1] === second[1]
}

const isStraightContinuation = (
  previous: RoundedPoint,
  current: RoundedPoint,
  next: RoundedPoint,
): boolean => {
  const crossProduct =
    (current[0] - previous[0]) * (next[1] - current[1]) -
    (current[1] - previous[1]) * (next[0] - current[0])
  const dotProduct =
    (current[0] - previous[0]) * (next[0] - current[0]) +
    (current[1] - previous[1]) * (next[1] - current[1])

  return crossProduct === 0 && dotProduct > 0
}

const roundPoint = (x: number, y: number, precision: number): RoundedPoint => {
  return [
    Number(formatPathNumber(x, precision)),
    Number(formatPathNumber(y, precision)),
  ]
}

const formatSubpath = (points: RoundedPoint[]): string => {
  const [firstPoint, ...restPoints] = points
  const rest = restPoints.map((point) => ` ${point[0]} ${point[1]}`).join('')

  return `M${firstPoint[0]} ${firstPoint[1]}${rest}`
}

export const segmentsToPathData = (
  segments: PathSegment[],
  precision: number,
): string => {
  const subpaths: RoundedPoint[][] = []
  let currentSubpath: RoundedPoint[] = []

  segments.forEach(([startX, startY, endX, endY]) => {
    const start = roundPoint(startX, startY, precision)
    const end = roundPoint(endX, endY, precision)

    if (isSamePoint(start, end)) {
      return
    }

    const lastPoint = currentSubpath[currentSubpath.length - 1]

    if (!lastPoint || !isSamePoint(lastPoint, start)) {
      currentSubpath = [start, end]
      subpaths.push(currentSubpath)
      return
    }

    const previousPoint = currentSubpath[currentSubpath.length - 2]

    if (isStraightContinuation(previousPoint, lastPoint, end)) {
      currentSubpath[currentSubpath.length - 1] = end
      return
    }

    currentSubpath.push(end)
  })

  const uniqueSubpaths = new Set(subpaths.map(formatSubpath))

  return Array.from(uniqueSubpaths).join('')
}
