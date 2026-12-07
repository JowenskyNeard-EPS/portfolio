import { tokenThemes, type ThemeName } from '@/styles/tokenModel.generated'

import styles from './ColorDocs.module.css'
import { Swatch } from './Swatch'

interface ActiveRolesProps {
  theme: ThemeName
}

export const ActiveRoles = ({ theme }: ActiveRolesProps) => (
  <section className={styles.block} aria-labelledby="color-roles-active">
    <h3 id="color-roles-active" className={styles.heading}>
      Semantic roles: {theme} (active theme)
    </h3>
    <p className={styles.note}>
      Swatches use the live CSS variable, so they follow the Theme toolbar.
      Hex and oklch are the generated values for this theme.
    </p>
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">Color</th>
          <th scope="col">Role</th>
          <th scope="col">Points at</th>
          <th scope="col">Hex</th>
          <th scope="col">oklch</th>
        </tr>
      </thead>
      <tbody>
        {tokenThemes[theme].map((role) => (
          <tr key={role.role}>
            <td>
              <Swatch color={`var(${role.cssName})`} />
            </td>
            <th scope="row">
              <code>{role.cssName}</code>
            </th>
            <td>{role.targetCssName}</td>
            <td className={styles.nowrap}>{role.hex}</td>
            <td className={`${styles.muted} ${styles.nowrap}`}>{role.oklch}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
)
