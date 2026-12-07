import type { ComponentPropsWithoutRef } from 'react'

import styles from './Button.module.css'

type ButtonVariant = 'solid' | 'outline'
type ButtonSize = 'md' | 'sm'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = ({
  variant = 'solid',
  size = 'md',
  type = 'button',
  className,
  children,
  ...buttonProps
}: ButtonProps) => {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ')

  return (
    <button {...buttonProps} type={type} className={classes}>
      {children}
    </button>
  )
}
