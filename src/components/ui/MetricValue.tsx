import { Fragment, type CSSProperties } from 'react'

import styles from './MetricValue.module.css'

interface MetricValueProps {
  value: string
}

const ARROW_CHARACTER = '→'
const LONG_VALUE_LENGTH = 6

export const MetricValue = ({ value }: MetricValueProps) => {
  const valueParts = value.split(ARROW_CHARACTER)
  const isLongValue = value.length > LONG_VALUE_LENGTH

  return (
    <span
      className={styles.root}
      style={{ '--value-length': value.length } as CSSProperties}
    >
      <span className={isLongValue ? styles.long : undefined}>
        {valueParts.map((part, partIndex) => (
          <Fragment key={partIndex}>
            {partIndex > 0 ? (
              <span className={styles.arrow}>{ARROW_CHARACTER}</span>
            ) : null}
            {part}
          </Fragment>
        ))}
      </span>
    </span>
  )
}
