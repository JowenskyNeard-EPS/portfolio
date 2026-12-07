import { tokenThemes } from '@/styles/tokenModel.generated'

import styles from './ColorDocs.module.css'
import { Swatch } from './Swatch'

export const RoleComparison = () => (
  <section className={styles.block} aria-labelledby="color-roles-compare">
    <h3 id="color-roles-compare" className={styles.heading}>
      Semantic roles: dark and light
    </h3>
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">Role</th>
          <th scope="col">Dark</th>
          <th scope="col">Light</th>
        </tr>
      </thead>
      <tbody>
        {tokenThemes.dark.map((darkRole, index) => {
          const lightRole = tokenThemes.light[index]
          return (
            <tr key={darkRole.role}>
              <th scope="row">
                <code>{darkRole.cssName}</code>
              </th>
              <td>
                <span className={styles.pairCell}>
                  <Swatch color={darkRole.hex} />
                  {darkRole.hex}
                </span>
              </td>
              <td>
                <span className={styles.pairCell}>
                  <Swatch color={lightRole.hex} />
                  {lightRole.hex}
                </span>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  </section>
)
