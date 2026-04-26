import { useEffect, useRef } from 'react'
import './Hero.css'

function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      },
      { threshold: 0.1 }
    )
    if (heroRef.current) {
      observer.observe(heroRef.current)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Disponible para trabajar
          </div>
          
          <h1 className="hero-title">
            Ingeniero en
            <span className="highlight"> Ciencias de la Computación</span>
          </h1>
          
          <p className="hero-subtitle">
            Desarrollador Backend y Front  | Especialista en Infraestructura
          </p>
          
          <p className="hero-description">
            Construyendo soluciones robustas que conectan desarrollo, datos e infraestructura. 
            Transformo desafíos técnicos en sistemas eficientes y escalables.
          </p>
          
          <div className="hero-cta">
             <a href="/CV_Jorge_Altafuya_ Arias.pdf" download className="btn btn-primary">
              <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Descargar CV
            </a>
            <button className="btn btn-secondary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
              Ver Proyectos
            </button>
          </div>
          
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">3+</span>
              <span className="stat-label">Años de experiencia</span>
            </div>
            <div className="stat">
              <span className="stat-number">5+</span>
              <span className="stat-label">Proyectos completados</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Compromiso</span>
            </div>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="code-block">
            <div className="code-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <pre className="code-content">
              <code>
{`const perfil = {
  nombre: "Ingeniero en Ciencias de la Computación",
  enfoque: ["Desarrollo", "Infraestructura", "Datos"],
  tecnologias: {
    backend: ["PHP", "JavaScript", "Python"],
   .baseDatos: ["PostgreSQL", "Oracle", "MySQL"],
    infra: ["Proxmox", "Linux", "Zabbix"]
  },
  passion: "Crear soluciones robustas"
};`}
              </code>
            </pre>
          </div>
          
          <div className="floating-icons">
            <div className="float-icon php">PHP</div>
            <div className="float-icon postgres">JS</div>
            <div className="float-icon linux">Linux</div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <span>Scroll</span>
        <svg className="arrow-down" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

export default Hero