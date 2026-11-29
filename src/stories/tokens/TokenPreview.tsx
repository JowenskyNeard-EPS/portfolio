import type { CSSProperties } from 'react'

import styles from './Tokens.module.css'

export type TokenKind = 'color' | 'type' | 'space' | 'duration' | 'ease' | 'z'

interface TokenPreviewProps {
  kind: TokenKind
  name: string
}

const tokenVars = (name: string): CSSProperties =>
  ({ '--token': `var(${name})` }) as CSSProperties

const motionVars = (kind: TokenKind, name: string): CSSProperties =>
  ({
    '--duration':
      kind === 'duration' ? `var(${name})` : 'var(--duration-medium)',
    '--ease': kind === 'ease' ? `var(${name})` : 'var(--ease-enter)',
  }) as CSSProperties

export const TokenPreview = ({ kind, name }: TokenPreviewProps) => {
  switch (kind) {
    case 'color':
      return <span className={styles.swatch} style={tokenVars(name)} />
    case 'type':
      return (
        <span className={styles.type} style={tokenVars(name)}>
          Aa
        </span>
      )
    case 'space':
      return <span className={styles.space} style={tokenVars(name)} />
    case 'duration':
    case 'ease':
      return (
        <span className={styles.track} style={motionVars(kind, name)}>
          <span className={styles.dot} />
        </span>
      )
    case 'z':
      return (
        <span className={styles.layers}>
          <span className={styles.layerBase} />
          <span className={styles.layerToken} style={tokenVars(name)} />
        </span>
      )
  }
}
