let mainContentElement: HTMLElement | null = null

export const setMainContentElement = (element: HTMLElement | null): void => {
  mainContentElement = element
}

export const getMainContentElement = (): HTMLElement | null => mainContentElement
