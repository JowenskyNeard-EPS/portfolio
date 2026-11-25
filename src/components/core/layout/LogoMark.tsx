import styles from './LogoMark.module.css'

import { BrandMark } from '@/components/core/layout/BrandMark'
import { Z } from '@/lib/zIndex'

export const LogoMark = () => (
  <a
    href="/"
    className={styles.mark}
    style={{ zIndex: Z.overlay }}
    aria-label="Home"
  >
    <BrandMark className={styles.markSvg} />
  </a>
)
