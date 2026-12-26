import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import './ErrorBoundary.css'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {
      hasError: true,
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application rendering error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="error-boundary" role="alert">
          <span className="error-boundary-label">Unexpected error</span>

          <h1 className="error-boundary-title">
            Something went wrong<span>.</span>
          </h1>

          <p className="error-boundary-description">
            An unexpected error occurred while loading this experience. Please try refreshing the
            page.
          </p>

          <div className="error-boundary-actions">
            <button
              type="button"
              className="error-boundary-button"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>

            <a href="/" className="error-boundary-home">
              Back to homepage
            </a>
          </div>
        </section>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
