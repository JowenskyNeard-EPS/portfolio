import styles from './Tokens.module.css'
import { TokenSection } from './TokenSection'
import { useRootTokens } from './useRootTokens'

export const TokenGallery = () => {
  const tokens = useRootTokens()

  return (
    <div className={styles.gallery}>
      <TokenSection title="Color" prefix="--color-" kind="color" tokens={tokens} />
      <TokenSection title="Type scale" prefix="--text-" kind="type" tokens={tokens} />
      <TokenSection title="Spacing" prefix="--space-" kind="space" tokens={tokens} />
      <TokenSection
        title="Duration (hover the track)"
        prefix="--duration-"
        kind="duration"
        tokens={tokens}
      />
      <TokenSection
        title="Easing (hover the track)"
        prefix="--ease-"
        kind="ease"
        tokens={tokens}
      />
      <TokenSection title="Z-index" prefix="--z-" kind="z" tokens={tokens} />
    </div>
  )
}
