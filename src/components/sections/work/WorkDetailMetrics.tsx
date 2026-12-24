import { MetricValue } from '@/components/ui/MetricValue'
import type { ProjectMetric } from '@/content/work'

import styles from './WorkDetailMetrics.module.css'

interface WorkDetailMetricsProps {
  metrics: ProjectMetric[]
}

export const WorkDetailMetrics = ({ metrics }: WorkDetailMetricsProps) => {
  if (metrics.length === 0) {
    return null
  }

  return (
    <dl className={styles.metrics}>
      {metrics.map((metric) => (
        <div key={metric.label} className={styles.metric}>
          <dt className={styles.label}>{metric.label}</dt>
          <dd className={styles.value}>
            <MetricValue value={metric.value} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
