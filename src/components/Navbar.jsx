import { useState } from 'react'
import './Navbar.css'

function Navbar({ darkMode, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMenuOpen(false)
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="logo-bracket">&lt;</span>
          <span className="logo-text">Ingeniero</span>
          <span className="logo-slash">/</span>
          <span className="logo-text">Sistemas</span>
          <span className="logo-bracket">&gt;</span>
        </div>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><button onClick={() => scrollTo('hero')}>Inicio</button></li>
          <li><button onClick={() => scrollTo('about')}>Sobre mí</button></li>
          <li><button onClick={() => scrollTo('projects')}>Proyectos</button></li>
          <li><button onClick={() => scrollTo('infrastructure')}>Infraestructura</button></li>
          <li><button onClick={() => scrollTo('skills')}>Habilidades</button></li>
          <li><button onClick={() => scrollTo('contact')}>Contacto</button></li>
        </ul>

        <div className="navbar-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Cambiar tema">
            {darkMode ? (
              <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menú">
            <span className={`hamburger ${menuOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar