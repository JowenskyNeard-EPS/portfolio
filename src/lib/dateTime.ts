export const toEmploymentStartDateTime = (year: string): string => `${year}-01-01`

export const toEmploymentEndDateTime = (
  year: string | 'Present',
): string | undefined => {
  if (year === 'Present') {
    return undefined
  }

  return `${year}-12-31`
}
