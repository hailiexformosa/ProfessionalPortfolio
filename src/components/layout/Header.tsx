import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import ThemeToggle from '../common/ThemeToggle'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-container">
        <Link
          className="header-logo"
          to="/"
          aria-label="Hailie Jade Formosa — Home"
          onClick={() => setIsMenuOpen(false)}
        >
          HJF<span>.</span>
        </Link>

        <div className="header-controls">
          <ThemeToggle />

          <button
            type="button"
            className="header-menu-toggle"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>

        <nav
          id="main-navigation"
          className={`header-navigation ${isMenuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          <ul className="header-links">
            <li>
              <NavLink to="/" end onClick={() => setIsMenuOpen(false)}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/about" onClick={() => setIsMenuOpen(false)}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink to="/projects" onClick={() => setIsMenuOpen(false)}>
                Projects
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
