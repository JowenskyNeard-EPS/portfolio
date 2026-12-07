import type { ComponentPropsWithoutRef } from 'react'

import NextLink from 'next/link'

import { Icon } from '@/components/ui/Icon'

import styles from './Link.module.css'

interface LinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'href'> {
  href: string
}

const EXTERNAL_HREF_PATTERN = /^(?:https?:)?\/\//i
const NEW_TAB_NOTICE = ' (opens in a new tab)'

export const Link = ({ href, className, children, ...anchorProps }: LinkProps) => {
  const classes = className ? `${styles.link} ${className}` : styles.link

  if (!EXTERNAL_HREF_PATTERN.test(href)) {
    return (
      <NextLink {...anchorProps} href={href} className={classes}>
        {children}
      </NextLink>
    )
  }

  return (
    <a
      {...anchorProps}
      href={href}
      className={classes}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className={styles.visuallyHidden}>{NEW_TAB_NOTICE}</span>
      <Icon name="arrow-up-right" className={styles.marker} />
    </a>
  )
}
