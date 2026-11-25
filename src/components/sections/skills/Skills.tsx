import styles from './Skills.module.css'

import { Label } from '@/components/ui/Label'
import { skillGroups } from '@/content/skills'

export const Skills = () => {
  return (
    <section id="skills" className={styles.section} aria-label="Skills">
      <div className={styles.header}>
        <Label as="h2">Skills</Label>
      </div>

      <dl className={styles.groups}>
        {skillGroups.map((group) => (
          <div key={group.id} className={styles.group}>
            <dt className={styles.groupName}>{group.name}</dt>
            <dd className={styles.items}>{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
