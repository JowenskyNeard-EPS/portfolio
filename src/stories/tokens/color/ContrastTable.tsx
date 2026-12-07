import type { CSSProperties } from 'react'

import {
  tokenContrast,
  type TokenContrastResult,
} from '@/styles/tokenModel.generated'

import { getRoleHex } from '../../theme/roleHex'

import styles from './ColorDocs.module.css'
import contrastStyles from './ContrastTable.module.css'

const getChipVars = (result: TokenContrastResult): CSSProperties =>
  ({
    '--chip-foreground': getRoleHex(result.theme, result.foreground),
    '--chip-background': getRoleHex(result.theme, result.background),
  }) as CSSProperties

export const ContrastTable = () => (
  <section className={styles.block} aria-labelledby="color-contrast">
    <h3 id="color-contrast" className={styles.heading}>
      Contrast (both themes)
    </h3>
    <p className={styles.note}>
      WCAG 2.x ratio is enforced in CI: 4.5 for text, 3 for UI. APCA Lc is
      informational and never fails a build.
    </p>
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">Theme</th>
          <th scope="col">Pair</th>
          <th scope="col">Sample</th>
          <th scope="col">Needs</th>
          <th scope="col">WCAG ratio</th>
          <th scope="col">Result</th>
          <th scope="col">APCA Lc (info)</th>
        </tr>
      </thead>
      <tbody>
        {tokenContrast.map((result) => (
          <tr key={`${result.theme}-${result.foreground}-${result.background}`}>
            <td>{result.theme}</td>
            <th scope="row">
              {result.foreground} on {result.background}
            </th>
            <td>
              <span
                className={contrastStyles.chip}
                style={getChipVars(result)}
                aria-hidden="true"
              >
                {result.use === 'text' ? 'Aa' : <span className={contrastStyles.line} />}
              </span>
            </td>
            <td>
              {result.minimum} ({result.use})
            </td>
            <td>{result.ratio.toFixed(2)}</td>
            <td className={contrastStyles.result}>
              {result.isPassing ? 'Pass' : 'Fail'}
            </td>
            <td className={contrastStyles.info}>{result.apca.toFixed(1)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
)
