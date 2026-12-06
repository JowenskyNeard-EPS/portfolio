let cachedResult: boolean | undefined

const probeWebGL2 = (): boolean => {
  try {
    const probeCanvas = document.createElement('canvas')
    const probeContext = probeCanvas.getContext('webgl2')

    if (!probeContext) {
      return false
    }

    probeContext.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

export const canUseWebGL2 = (): boolean => {
  if (typeof document === 'undefined') {
    return false
  }

  if (cachedResult === undefined) {
    cachedResult = probeWebGL2()
  }

  return cachedResult
}
