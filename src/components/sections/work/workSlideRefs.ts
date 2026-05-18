const slideElements = new Map<string, HTMLElement>()

export const registerWorkSlide = (
  projectId: string,
  element: HTMLElement | null,
): void => {
  if (element) {
    slideElements.set(projectId, element)
    return
  }

  slideElements.delete(projectId)
}

export const getWorkSlide = (projectId: string): HTMLElement | null =>
  slideElements.get(projectId) ?? null
