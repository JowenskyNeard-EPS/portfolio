import styles from './AboutText.module.css'

import { personal } from '@/content/personal'

export const AboutText = () => (
  <div className={styles.fragments}>
    {personal.about.fragments.map((fragment) => (
      <p key={fragment} data-about-fragment="" className={styles.fragment}>
        {fragment}
      </p>
    ))}
  </div>
)
