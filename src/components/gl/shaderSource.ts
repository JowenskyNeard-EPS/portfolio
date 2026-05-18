export const getShaderSource = (
  source: string | { default: string },
): string => (typeof source === 'string' ? source : source.default)
