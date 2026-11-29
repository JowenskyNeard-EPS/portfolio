import styles from './Tokens.module.css'
import { TokenPreview, type TokenKind } from './TokenPreview'
import type { TokenMap } from './useRootTokens'

interface TokenSectionProps {
  title: string
  prefix: string
  kind: TokenKind
  tokens: TokenMap
}

export const TokenSection = ({
  title,
  prefix,
  kind,
  tokens,
}: TokenSectionProps) => {
  const names = Object.keys(tokens).filter((name) => name.startsWith(prefix))

  return (
    <section aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      <ul className={styles.list}>
        {names.map((name) => (
          <li key={name} className={styles.row}>
            <code className={styles.name}>{name}</code>
            <code className={styles.value}>{tokens[name]}</code>
            <span className={styles.preview}>
              <TokenPreview kind={kind} name={name} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
