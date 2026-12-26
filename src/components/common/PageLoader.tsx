import './PageLoader.css'

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <div className="page-loader-spinner" aria-hidden="true" />

      <span className="page-loader-text">Loading experience...</span>
    </div>
  )
}

export default PageLoader
