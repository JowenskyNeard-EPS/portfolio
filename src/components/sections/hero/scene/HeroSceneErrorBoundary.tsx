import { Component, type ReactNode } from 'react'

interface HeroSceneErrorBoundaryProps {
  children: ReactNode
  onFailure: () => void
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

  componentDidCatch(): void {
    const { onFailure } = this.props

    onFailure()
  }

  render(): ReactNode {
    const { hasError } = this.state
    const { children } = this.props

    return hasError ? null : children
  }
}
