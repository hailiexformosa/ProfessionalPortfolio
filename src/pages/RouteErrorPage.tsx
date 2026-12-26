import { Link } from 'react-router-dom'
import '../components/common/ErrorBoundary.css'

function RouteErrorPage() {
  return (
    <main className="error-boundary" role="alert">
      <span className="error-boundary-label">Navigation error</span>

      <h1 className="error-boundary-title">
        Something went wrong<span>.</span>
      </h1>

      <p className="error-boundary-description">
        We couldn't load this page. Please try again or return to the homepage.
      </p>

      <div className="error-boundary-actions">
        <button
          type="button"
          className="error-boundary-button"
          onClick={() => window.location.reload()}
        >
          Reload page
        </button>

        <Link to="/" className="error-boundary-home">
          Back to homepage
        </Link>
      </div>
    </main>
  )
}

export default RouteErrorPage
