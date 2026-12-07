import { tokenPalette } from '@/styles/tokenModel.generated'

import styles from './ColorDocs.module.css'
import { Swatch } from './Swatch'

export const PaletteTable = () => (
  <section className={styles.block} aria-labelledby="color-palette">
    <h3 id="color-palette" className={styles.heading}>
      Palette (fixed colors)
    </h3>
    <p className={styles.note}>
      Names never change and never flip per theme. Swatches use the CSS
      variable; oklch and hex come from the generated model.
    </p>
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">Color</th>
          <th scope="col">Name</th>
          <th scope="col">oklch</th>
          <th scope="col">Hex</th>
          <th scope="col">Use</th>
        </tr>
      </thead>
      <tbody>
        {tokenPalette.map((color) => (
          <tr key={color.name}>
            <td>
              <Swatch color={`var(${color.cssName})`} />
            </td>
            <th scope="row">
              <code>{color.cssName}</code>
            </th>
            <td className={styles.nowrap}>{color.oklch}</td>
            <td className={styles.nowrap}>{color.hex}</td>
            <td className={styles.muted}>{color.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
)
