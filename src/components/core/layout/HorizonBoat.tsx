import 'server-only'

import type { CSSProperties } from 'react'

import styles from './HorizonBoat.module.css'

import { DrawOnSvg } from '@/components/ui/DrawOnSvg'
import { createBoatPath } from '@/lib/motifs/motifPaths'
import { formatPathNumber } from '@/lib/motifs/segmentsToPathData'

interface HorizonBoatProps {
  position?: number
}

const FRAME_WIDTH = 270
const HULL_SUBPATH_COUNT = 3
const LANTERN_RADIUS = 3
const PRECISION = 1

const splitSubpaths = (pathData: string): string[] => {
  return pathData
    .split('M')
    .filter(Boolean)
    .map((subpath) => `M${subpath}`)
}

const getCoordinates = (subpath: string): number[] => {
  return subpath.slice(1).split(' ').map(Number)
}

const format = (value: number): string => formatPathNumber(value, PRECISION)

const getLanternPath = (postSubpath: string): string => {
  const coordinates = getCoordinates(postSubpath)
  const centerX = coordinates[coordinates.length - 2]
  const centerY = coordinates[coordinates.length - 1] + LANTERN_RADIUS
  const diameter = LANTERN_RADIUS * 2
  const arc = `a${LANTERN_RADIUS} ${LANTERN_RADIUS} 0 1 0`

  return `M${format(centerX - LANTERN_RADIUS)} ${format(centerY)}${arc} ${diameter} 0${arc} ${-diameter} 0`
}

// The shared boat and wake frame is wider than the boat, so crop to the hull.
const getCroppedViewBox = (subpaths: string[], frameHeight: string): string => {
  const xValues = subpaths
    .flatMap(getCoordinates)
    .filter((_, index) => index % 2 === 0)
  const minX = Math.min(...xValues)
  const maxX = Math.max(...xValues)

  return `${format(minX)} 0 ${format(maxX - minX)} ${frameHeight}`
}

export const HorizonBoat = ({ position = 0.775 }: HorizonBoatProps) => {
  const { viewBox, paths } = createBoatPath(FRAME_WIDTH)
  const subpaths = splitSubpaths(paths[0])
  const frameHeight = viewBox.split(' ')[3]
  const croppedViewBox = getCroppedViewBox(subpaths, frameHeight)
  const [, , width, height] = croppedViewBox.split(' ')
  const boxStyle = {
    '--boat-aspect': `${width} / ${height}`,
    '--boat-position': position,
  } as CSSProperties

  return (
    <div className={styles.boat} style={boxStyle} aria-hidden="true">
      <div className={styles.bob}>
        <DrawOnSvg viewBox={croppedViewBox}>
          <path d={subpaths.slice(0, HULL_SUBPATH_COUNT).join('')} pathLength="1" />
          <path d={subpaths.slice(HULL_SUBPATH_COUNT).join('')} pathLength="1" />
          <path d={getLanternPath(subpaths[subpaths.length - 1])} pathLength="1" />
        </DrawOnSvg>
      </div>
    </div>
  )
}
