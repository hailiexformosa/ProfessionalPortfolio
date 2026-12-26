import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-meta">
          <span>04 / Get in touch</span>
        </div>

        <h2 className="footer-title">
          Let's create something<span>.</span>
        </h2>

        <p className="footer-tagline">Good ideas deserve to be brought to life.</p>

        <a href="/contact" className="footer-contact-link">
          Get in touch
          <ArrowOutwardIcon />
        </a>

        <div className="footer-bottom">
          <div className="footer-brand">
            <a href="/" className="footer-logo" aria-label="Hailie Jade Formosa — Home">
              HJF<span>.</span>
            </a>

            <p>Creative Computing Student — Malta</p>
          </div>

          <p className="footer-copyright">© {currentYear} Hailie Jade Formosa</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
