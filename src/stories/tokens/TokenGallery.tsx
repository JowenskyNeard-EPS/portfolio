import type { ThemeName } from '@/styles/tokenModel.generated'

import { ColorDocs } from './color/ColorDocs'
import styles from './Tokens.module.css'
import { TokenSection } from './TokenSection'
import { useRootTokens } from './useRootTokens'

interface TokenGalleryProps {
  activeTheme: ThemeName
}

export const TokenGallery = ({ activeTheme }: TokenGalleryProps) => {
  const tokens = useRootTokens()

  return (
    <div className={styles.gallery}>
      <ColorDocs activeTheme={activeTheme} />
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
