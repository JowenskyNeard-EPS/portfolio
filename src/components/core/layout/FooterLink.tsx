import type { ReactNode } from 'react'

import styles from './SiteFooter.module.css'

import { Icon, type IconName } from '@/components/ui/Icon'

interface FooterLinkProps {
  href: string
  label: string
  icon: IconName
  external?: boolean
  download?: string
  children?: ReactNode
}

export const FooterLink = ({
  href,
  label,
  icon,
  external = false,
  download,
  children,
}: FooterLinkProps) => (
  <li>
    <a
      className={styles.link}
      href={href}
      aria-label={label}
      title={children ? undefined : label}
      download={download}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <Icon name={icon} />
      {children}
    </a>
  </li>
)
