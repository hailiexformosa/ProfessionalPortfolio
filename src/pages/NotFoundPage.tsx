import { Link } from 'react-router-dom'
import '../styles/pages.css'

function NotFoundPage() {
  return (
    <section className="page-section">
      <span className="page-eyebrow">Error / 404</span>

      <h1 className="page-title">
        Lost in the code<span>.</span>
      </h1>

      <p className="page-tagline">This page doesn't seem to exist.</p>

      <Link to="/" className="page-action">
        Back to homepage
      </Link>
    </section>
  )
}

export default NotFoundPage
