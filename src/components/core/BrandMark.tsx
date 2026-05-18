import { personal } from '@/content/personal'

interface BrandMarkProps {
  className?: string
}

export const BrandMark = ({ className }: BrandMarkProps) => (
  <svg
    className={className}
    width="32"
    height="32"
    viewBox="0 0 32 32"
    aria-hidden="true"
  >
    <rect width="32" height="32" fill="var(--color-void, #050505)" />
    <text
      x="16"
      y="21"
      textAnchor="middle"
      fontFamily="var(--font-mono)"
      fontSize="13"
      letterSpacing="0.05em"
      fill="var(--color-signal, #c8ff00)"
    >
      {personal.initials}
    </text>
  </svg>
)
