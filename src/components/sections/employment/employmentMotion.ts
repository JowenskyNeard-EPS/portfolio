export const highlightContainerVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: {
      duration: 0.3,
      ease: [0.16, 1, 0.3, 1] as const,
      when: 'beforeChildren',
      staggerChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.2, ease: [0.7, 0, 1, 1] as const },
  },
}

export const highlightItemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: { opacity: 0, y: 4, transition: { duration: 0.15 } },
}

export const reducedHighlightContainerVariants = {
  hidden: { opacity: 1, height: 'auto' },
  visible: { opacity: 1, height: 'auto' },
  exit: { opacity: 1, height: 'auto' },
}

export const reducedHighlightItemVariants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 1, y: 0 },
}
