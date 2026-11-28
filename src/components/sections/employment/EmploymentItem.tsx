'use client'

import { useId } from 'react'

import styles from './EmploymentItem.module.css'

import { EmploymentHighlights } from '@/components/sections/employment/EmploymentHighlights'
import type { EmploymentEntry } from '@/content/employment'
import { useEmploymentItemReveal } from '@/components/sections/employment/useEmploymentItemReveal'
import {
  toEmploymentEndDateTime,
  toEmploymentStartDateTime,
} from '@/lib/dateTime'

interface EmploymentItemInteraction {
  isDimmed: boolean
  isExpanded: boolean
  onHover: (id: string | null) => void
  onToggle: (id: string) => void
}

interface EmploymentItemProps {
  entry: EmploymentEntry
  interaction: EmploymentItemInteraction
}

const formatYearRange = (
  startYear: string,
  endYear: string | 'Present',
): string => `${startYear} → ${endYear}`

export const EmploymentItem = ({ entry, interaction }: EmploymentItemProps) => {
  const highlightsId = useId()
  const { articleRef, companyInnerRef, roleRef, ruleRef, descriptionRef } =
    useEmploymentItemReveal()

  const hasHighlights = Boolean(entry.highlights?.length)
  const startDateTime = toEmploymentStartDateTime(entry.startYear)
  const endDateTime = toEmploymentEndDateTime(entry.endYear)
  const rangeDateTime = endDateTime
    ? `${startDateTime}/${endDateTime}`
    : startDateTime

  const articleClassName = [
    styles.article,
    interaction.isDimmed ? styles.dimmed : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article
      ref={articleRef}
      className={articleClassName}
      onMouseEnter={() => interaction.onHover(entry.id)}
      onMouseLeave={() => interaction.onHover(null)}
    >
      <header className={styles.header}>
        <div className={styles.companyMask}>
          <h3 ref={companyInnerRef} className={styles.company}>
            {entry.company}
          </h3>
        </div>
        <time
          className={styles.years}
          dateTime={rangeDateTime}
        >
          {formatYearRange(entry.startYear, entry.endYear)}
        </time>
      </header>

      <p ref={roleRef} className={styles.role}>
        {entry.role}
      </p>

      <div ref={ruleRef} className={styles.rule} aria-hidden="true" />

      <div className={styles.descriptionRow}>
        <p ref={descriptionRef} className={styles.description}>
          {entry.description}
        </p>

        {hasHighlights ? (
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={interaction.isExpanded}
            aria-controls={highlightsId}
            aria-label={`${interaction.isExpanded ? 'Hide' : 'Show'} highlights for ${entry.company}`}
            onClick={() => interaction.onToggle(entry.id)}
          >
            <span aria-hidden="true">
              {interaction.isExpanded ? '−' : '+'}
            </span>
          </button>
        ) : null}
      </div>

      {hasHighlights && entry.highlights ? (
        <EmploymentHighlights
          highlightsId={highlightsId}
          highlights={entry.highlights}
          isExpanded={interaction.isExpanded}
        />
      ) : null}
    </article>
  )
}
