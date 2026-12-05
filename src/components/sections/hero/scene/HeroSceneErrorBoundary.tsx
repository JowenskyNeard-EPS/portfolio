import { Component, type ReactNode } from 'react'

interface HeroSceneErrorBoundaryProps {
  children: ReactNode
}

interface HeroSceneErrorBoundaryState {
  hasError: boolean
}

export class HeroSceneErrorBoundary extends Component<
  HeroSceneErrorBoundaryProps,
  HeroSceneErrorBoundaryState
> {
  state: HeroSceneErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): HeroSceneErrorBoundaryState {
    return { hasError: true }
  }

  render(): ReactNode {
    const { hasError } = this.state
    const { children } = this.props

    return hasError ? null : children
  }
}
