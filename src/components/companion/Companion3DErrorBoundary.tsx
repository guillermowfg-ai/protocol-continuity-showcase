import { Component, type ErrorInfo, type ReactNode } from 'react'

type Companion3DErrorBoundaryProps = {
  children: ReactNode
  fallback: ReactNode
}

type Companion3DErrorBoundaryState = {
  hasError: boolean
}

export class Companion3DErrorBoundary extends Component<
  Companion3DErrorBoundaryProps,
  Companion3DErrorBoundaryState
> {
  state: Companion3DErrorBoundaryState = {
    hasError: false,
  }

  static getDerivedStateFromError(): Companion3DErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // Intentionally quiet: the visible fallback keeps the showcase stable.
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }

    return this.props.children
  }
}
