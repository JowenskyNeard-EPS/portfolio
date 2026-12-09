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
      {spread.stack.length > 0 ? (
        <div className={styles.stack}>
          <p className={styles.stackLabel}>Stack</p>
          <ul className={styles.stackList}>
            {spread.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <p className={styles.pageNumber}>{formatPageNumber(index * 2 + 1)}</p>
    </div>
  )
}
