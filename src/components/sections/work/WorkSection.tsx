import { Label } from '@/components/ui/Label'
import { WorkCard } from '@/components/ui/WorkCard'
import { projects } from '@/content/work'

import styles from './WorkSection.module.css'

export const WorkSection = () => {
  if (projects.length === 0) {
    return null
  }

  return (
    <section id="work" className={styles.section} aria-label="Work">
      <div className={styles.header}>
        <Label as="h2">Work</Label>
      </div>

      <ul className={styles.grid}>
        {projects.map((project) => (
          <li key={project.id}>
            <WorkCard
              title={project.title}
              summary={project.description}
              metrics={project.metrics}
              href={`/work/${project.id}`}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
