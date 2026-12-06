import 'server-only'

import { createBankPath } from '@/lib/motifs/bankPath'
import { createRippleEllipses } from '@/lib/motifs/ripplePath'
import { formatPathNumber } from '@/lib/motifs/segmentsToPathData'
import type {
  DividerKind,
  DividerPath,
  DividerPaths,
  MotifEllipse,
} from '@/types/motif'

const LINE_VIEW_BOX_WIDTH = 600
const DIVIDER_HEIGHT = 8
const RIPPLE_COUNT = 3
const RIPPLE_BOX_WIDTH = 160
const RIPPLE_DRAW_START = 0.9
const RIPPLE_DRAW_SPAN = 0.12
const RIPPLE_SCALE = 0.5
const PRECISION = 1
const FRACTION_PRECISION = 3

const format = (value: number): string => formatPathNumber(value, PRECISION)

const roundFraction = (value: number): number => {
  return Number(value.toFixed(FRACTION_PRECISION))
}

const getRunPath = (subpath: string): DividerPath => {
  const xValues = subpath
    .slice(1)
    .split(' ')
    .map(Number)
    .filter((_, index) => index % 2 === 0)
  const minX = Math.min(...xValues)
  const maxX = Math.max(...xValues)

  return {
    d: subpath,
    drawStart: roundFraction(minX / LINE_VIEW_BOX_WIDTH),
    drawSpan: roundFraction((maxX - minX) / LINE_VIEW_BOX_WIDTH),
  }
}

const getRippleArcPath = (
  ellipse: MotifEllipse,
  slotWidth: number,
  slotIndex: number,
): DividerPath => {
  const rx = Math.min(ellipse.rx * RIPPLE_SCALE, slotWidth * 0.45)
  const ry = (rx * ellipse.ry) / ellipse.rx
  const cx = slotWidth * (slotIndex + 0.5)
  const y = format(DIVIDER_HEIGHT - ry)
  const left = format(cx - rx)
  const arc = `A${format(rx)} ${format(ry)} 0 0 1`

  return {
    d: `M${left} ${y}${arc} ${format(cx + rx)} ${y}${arc} ${left} ${y}`,
    drawStart: RIPPLE_DRAW_START,
    drawSpan: RIPPLE_DRAW_SPAN,
  }
}

const createWaterlinePaths = (): DividerPaths => {
  const { ellipses } = createRippleEllipses(RIPPLE_COUNT, RIPPLE_BOX_WIDTH)
  const slotWidth = RIPPLE_BOX_WIDTH / RIPPLE_COUNT
  const orderedEllipses = [...ellipses].sort((first, second) => first.cx - second.cx)

  return {
    line: {
      viewBox: `0 0 ${LINE_VIEW_BOX_WIDTH} ${DIVIDER_HEIGHT}`,
      paths: [
        {
          d: `M0 ${DIVIDER_HEIGHT} ${LINE_VIEW_BOX_WIDTH} ${DIVIDER_HEIGHT}`,
          drawStart: 0,
          drawSpan: 1,
        },
      ],
    },
    ripples: {
      viewBox: `0 0 ${RIPPLE_BOX_WIDTH} ${DIVIDER_HEIGHT}`,
      paths: orderedEllipses.map((ellipse, slotIndex) =>
        getRippleArcPath(ellipse, slotWidth, slotIndex),
      ),
    },
  }
}

export const createDividerPaths = (
  kind: DividerKind,
  variant: number,
): DividerPaths => {
  if (kind === 'waterline') {
    return createWaterlinePaths()
  }

  const { viewBox, paths } = createBankPath(
    LINE_VIEW_BOX_WIDTH,
    DIVIDER_HEIGHT,
    variant,
  )
  const subpaths = paths[0].split('M').filter(Boolean).map((run) => `M${run}`)

  return { line: { viewBox, paths: subpaths.map(getRunPath) }, ripples: null }
}
