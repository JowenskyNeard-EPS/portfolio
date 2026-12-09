import styles from './Yearbook.module.css'

interface YearbookControlsProps {
  liveMessage: string
  canGoPrevious: boolean
  canGoNext: boolean
  onPreviousClick: () => void
  onNextClick: () => void
}

export const YearbookControls = ({
  liveMessage,
  canGoPrevious,
  canGoNext,
  onPreviousClick,
  onNextClick,
}: YearbookControlsProps) => {
  return (
    <>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.control}
          onClick={onPreviousClick}
          disabled={!canGoPrevious}
        >
          Previous
        </button>
        <button
          type="button"
          className={styles.control}
          onClick={onNextClick}
          disabled={!canGoNext}
        >
          Next
        </button>
      </div>
      <div className={styles.liveRegion} aria-live="polite">
        {liveMessage}
      </div>
    </>
  )
}
