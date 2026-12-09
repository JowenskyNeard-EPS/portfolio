import dynamic from 'next/dynamic'

import { createEmploymentSpreads } from '@/components/sections/employment/employmentSpreads'

const Employment = dynamic(() =>
  import('@/components/sections/employment/Employment').then((mod) => ({
    default: mod.Employment,
  })),
)

export const EmploymentSection = () => {
  const spreads = createEmploymentSpreads()

  return <Employment spreads={spreads} />
}
