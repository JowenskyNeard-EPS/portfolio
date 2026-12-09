import { YearbookMark } from '@/components/ui/YearbookMark'
import type { YearbookMarkState } from '@/hooks/useYearbookMarkDraw'
import type { YearbookSpread } from '@/types/yearbook'

import styles from './Yearbook.module.css'

const formatPageNumber = (value: number): string =>
  String(value).padStart(2, '0')

interface YearbookPageLeftProps {
  spread: YearbookSpread
  index: number
  markState: YearbookMarkState
}

export const YearbookPageLeft = ({
  spread,
  index,
  markState,
}: YearbookPageLeftProps) => {
  return (
    <div className={styles.pageLeft}>
      <YearbookMark
        mark={spread.mark}
        chapterNumber={formatPageNumber(index + 1)}
        markState={markState}
      />
      <p className={styles.pageNumber} data-yearbook-slot="page-number">
        {formatPageNumber(index * 2 + 1)}
      </p>
    </div>
  )
}
