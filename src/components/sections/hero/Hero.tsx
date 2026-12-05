import styles from './Hero.module.css'

import { HeroBackground } from '@/components/sections/hero/HeroBackground'
import { HeroGrid } from '@/components/sections/hero/HeroGrid'
import { HeroScrollIndicator } from '@/components/sections/hero/HeroScrollIndicator'
import { HeroSceneLoader } from '@/components/sections/hero/scene/HeroSceneLoader'
import { personal } from '@/content/personal'

export const Hero = () => (
  <section className={styles.section} aria-label="Introduction">
    <HeroBackground />
    <HeroSceneLoader />
    <HeroGrid />
    <div className={styles.content}>
      <h1 className={styles.headline}>{personal.name}</h1>
      <p className={styles.role}>{personal.role}</p>
      <p className={styles.tagline}>{personal.tagline}</p>
    </div>
    <HeroScrollIndicator />
  </section>
)
