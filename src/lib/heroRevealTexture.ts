import * as THREE from 'three'

const REVEAL_LABEL = 'v1.0.0'
const CANVAS_WIDTH = 1024
const CANVAS_HEIGHT = 512
const FONT_SPEC = '900 220px "Newsreader", Georgia, "Times New Roman", serif'

export const createHeroRevealTexture = async (): Promise<THREE.CanvasTexture> => {
  const canvas = document.createElement('canvas')
  canvas.width = CANVAS_WIDTH
  canvas.height = CANVAS_HEIGHT

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return new THREE.CanvasTexture(canvas)
  }

  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.load(FONT_SPEC)
  }

  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
  ctx.fillStyle = 'white'
  ctx.font = FONT_SPEC
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(REVEAL_LABEL, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2)

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true

  return texture
}

export const disposeHeroRevealTexture = (texture: THREE.CanvasTexture): void => {
  texture.dispose()
}
