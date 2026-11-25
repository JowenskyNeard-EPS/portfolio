import styles from './Intro.module.css'

import { personal } from '@/content/personal'

export const Intro = () => (
  <section className={styles.intro} aria-label="Introduction">
    <h1 className={styles.name}>{personal.name}</h1>
    <p className={styles.role}>{personal.role}</p>
    <p className={styles.tagline}>{personal.tagline}</p>
  </section>
)
