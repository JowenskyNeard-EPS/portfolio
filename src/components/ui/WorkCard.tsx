import NextLink from 'next/link'

import { MetricValue } from '@/components/ui/MetricValue'
import type { ProjectMetric } from '@/content/work'

import styles from './WorkCard.module.css'

interface WorkCardProps {
  title: string
  summary: string
  metrics: ProjectMetric[]
  href: string
}

const MAX_CARD_METRICS = 3

export const WorkCard = ({ title, summary, metrics, href }: WorkCardProps) => {
  const cardMetrics = metrics.slice(0, MAX_CARD_METRICS)

  return (
    <NextLink href={href} className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.summary}>{summary}</p>
      {cardMetrics.length > 0 ? (
        <dl className={styles.metrics}>
          {cardMetrics.map((metric) => (
            <div key={metric.label} className={styles.metric}>
              <dt className={styles.metricLabel}>{metric.label}</dt>
              <dd className={styles.metricValue}>
                <MetricValue value={metric.value} />
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </NextLink>
  )
}
