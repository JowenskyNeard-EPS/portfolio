import { Color } from 'three'

export interface SceneColors {
  paper: Color
  mist: Color
  signal: Color
}

const readColor = (style: CSSStyleDeclaration, propertyName: string): Color => {
  return new Color(style.getPropertyValue(propertyName).trim())
}

export const readSceneColors = (): SceneColors => {
  const style = getComputedStyle(document.documentElement)

  return {
    paper: readColor(style, '--color-paper-srgb'),
    mist: readColor(style, '--color-mist-srgb'),
    signal: readColor(style, '--color-signal-srgb'),
  }
}
