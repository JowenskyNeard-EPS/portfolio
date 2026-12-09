import { SkillsGraph } from '@/components/sections/skills/SkillsGraph'
import { SkillsGraphGate } from '@/components/sections/skills/SkillsGraphGate'
import { Label } from '@/components/ui/Label'
import { skillGroups } from '@/content/skills'
import { settleSkillsGraph } from '@/lib/skillsGraph/settleSkillsGraph'

import styles from './Skills.module.css'

const skillsGraphLayout = settleSkillsGraph(skillGroups)

export const Skills = () => {
  return (
    <section id="skills" className={styles.section} aria-label="Skills">
      <div className={styles.header}>
        <Label as="h2">Skills</Label>
      </div>

      <SkillsGraphGate layout={skillsGraphLayout}>
        <SkillsGraph layout={skillsGraphLayout} />
      </SkillsGraphGate>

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
