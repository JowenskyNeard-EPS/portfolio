import type { YearbookSpread } from '@/types/yearbook'

import styles from './Yearbook.module.css'

const MAX_HIGHLIGHTS = 5

interface YearbookPageRightProps {
  spread: YearbookSpread
  pageCounter: string
  titleId?: string
}

export const YearbookPageRight = ({
  spread,
  pageCounter,
  titleId,
}: YearbookPageRightProps) => {
  const highlights = spread.highlights.slice(0, MAX_HIGHLIGHTS)

  return (
    <div className={styles.pageRight}>
      <p className={styles.chapter} data-yearbook-slot="header">
        {spread.chapter}
      </p>
      <div className={styles.titleBlock}>
        <h3
          id={titleId}
          className={styles.title}
          data-yearbook-slot="title"
        >
          <span className={styles.srOnly}>{`${spread.title}, `}</span>
          {spread.role}
        </h3>
        <p className={styles.years} data-yearbook-slot="years">
          {spread.years}
          {spread.mark.isCurrent ? (
            <span className={styles.currentDot} aria-hidden="true" />
          ) : null}
        </p>
      </div>
      {highlights.length > 0 ? (
        <ul className={styles.highlights} data-yearbook-slot="highlights">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      ) : null}
      <div className={styles.footer}>
        {spread.superlative ? (
          <p className={styles.superlative}>{spread.superlative}</p>
        ) : null}
        <p className={styles.pageCounter} data-yearbook-slot="counter">
          {pageCounter}
        </p>
      </div>
    </div>
  )
}
