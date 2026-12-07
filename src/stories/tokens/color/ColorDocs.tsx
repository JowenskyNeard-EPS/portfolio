import type { ThemeName } from '@/styles/tokenModel.generated'

import styles from '../Tokens.module.css'

import { ActiveRoles } from './ActiveRoles'
import colorStyles from './ColorDocs.module.css'
import { ContrastTable } from './ContrastTable'
import { PaletteTable } from './PaletteTable'
import { RampStrips } from './RampStrips'
import { RoleComparison } from './RoleComparison'

interface ColorDocsProps {
  activeTheme: ThemeName
}

export const ColorDocs = ({ activeTheme }: ColorDocsProps) => (
  <section aria-label="Color">
    <h2 className={styles.title}>Color</h2>
    <div className={colorStyles.stack}>
      <PaletteTable />
      <RampStrips />
      <ActiveRoles theme={activeTheme} />
      <RoleComparison />
      <ContrastTable />
    </div>
  </section>
)
