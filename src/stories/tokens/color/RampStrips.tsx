import type { CSSProperties } from 'react'

import { tokenRamps, type TokenRampStep } from '@/styles/tokenModel.generated'

import styles from './ColorDocs.module.css'
import stripStyles from './RampStrips.module.css'

const RAMP_NAMES = Array.from(new Set(tokenRamps.map((step) => step.ramp)))

const getMarkers = (step: TokenRampStep): string[] => {
  const markers: string[] = []
  if (step.pinnedTo.length > 0) {
    markers.push(`pinned: ${step.pinnedTo.join(', ')}`)
  }
  if (step.wasMapped) {
    markers.push('gamut-mapped')
  }
  return markers
}

export const RampStrips = () => (
  <section className={styles.block} aria-labelledby="color-ramps">
    <h3 id="color-ramps" className={styles.heading}>
      Ramps
    </h3>
    <p className={styles.note}>
      Pinned: the step equals a palette color. Gamut-mapped: chroma was reduced
      at constant lightness and hue to fit sRGB.
    </p>
    <ul className={stripStyles.strips}>
      {RAMP_NAMES.map((rampName) => (
        <li key={rampName}>
          <h4 className={stripStyles.rampName}>{rampName}</h4>
          <ul className={stripStyles.strip}>
            {tokenRamps
              .filter((step) => step.ramp === rampName)
              .map((step) => (
                <li key={step.cssName} className={stripStyles.step}>
                  <span
                    className={stripStyles.chip}
                    style={{ '--swatch': `var(${step.cssName})` } as CSSProperties}
                    aria-hidden="true"
                  />
                  <code className={stripStyles.stepLabel}>{step.step}</code>
                  <code className={stripStyles.hex}>{step.hex}</code>
                  {getMarkers(step).map((marker) => (
                    <span key={marker} className={stripStyles.marker}>
                      {marker}
                    </span>
                  ))}
                </li>
              ))}
          </ul>
        </li>
      ))}
    </ul>
  </section>
)
