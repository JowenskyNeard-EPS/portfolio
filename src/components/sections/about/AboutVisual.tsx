import styles from './AboutVisual.module.css'

export const AboutVisual = () => (
  <div className={styles.visual} aria-hidden="true">
    <span className={styles.orb} />
    <span className={styles.orbSecondary} />
  </div>
)
