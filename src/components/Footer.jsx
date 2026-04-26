import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <span className="footer-logo">&lt;Ingeniero/Sistemas&gt;</span>
          <p className="footer-tagline">
            Construyendo soluciones que conectan desarrollo, datos e infraestructura
          </p>
        </div>
        
        <div className="footer-links">
          <a href="#hero">Inicio</a>
          <a href="#about">Sobre mí</a>
          <a href="#projects">Proyectos</a>
          <a href="#infrastructure">Infraestructura</a>
          <a href="#contact">Contacto</a>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Ingeniero en Sistemas. Todos los derechos reservados.</p>
          <p className="footer-credit">
            Portafolio diseñado para trabajo remoto internacional
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer