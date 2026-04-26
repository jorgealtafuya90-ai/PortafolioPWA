import { useEffect, useRef } from 'react'
import './Projects.css'

function Projects() {
  const projectsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      },
      { threshold: 0.1 }
    )
    if (projectsRef.current) {
      observer.observe(projectsRef.current)
    }
    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      title: 'CRM de Búsqueda - ALL DATA',
      description: 'Sistema de gestión de clientes y búsquedas avanzadas con PostgreSQL. Interfaz intuitiva para consulta y actualización de datos empresariales.',
      technologies: ['PHP', 'PostgreSQL', 'JavaScript', 'HTML/CSS'],
      icon: '👥',
      link: '#'
    },
    {
      title: 'Sistema de Reportes con Dashboards',
      description: 'Panel de métricas en tiempo real para monitoreo de KPIs empresariales. Gráficos interactivos y exportación de informes.',
      technologies: ['PHP', 'MySQL', 'Chart.js', 'JavaScript'],
      icon: '📊',
      link: '#'
    },
    {
      title: 'Sistema de Convenios',
      description: 'Gestión integral de convenios institucionales. Control de vencimientos, notificaciones y seguimiento de compromisos.',
      technologies: ['PHP', 'PostgreSQL', 'JavaScript'],
      icon: '📝',
      link: '#'
    },
    {
      title: 'Sistema de Gestión Documental',
      description: 'Repositorio digital con categorización, búsqueda y control de versiones. Flujo de aprobación de documentos.',
      technologies: ['PHP', 'PostgreSQL', 'Python', 'JavaScript'],
      icon: '📁',
      link: '#'
    },
    {
      title: 'Procesos ETL',
      description: 'Extracción, transformación y carga de datos entre sistemas. Automatización de flujos de datos para reporting.',
      technologies: ['Python', 'PostgreSQL', 'MySQL', 'SQL'],
      icon: '🔄',
      link: '#'
    }
  ]

  return (
    <section id="projects" className="projects" ref={projectsRef}>
      <div className="container">
        <h2 className="section-title">Proyectos</h2>
        <p className="section-subtitle">
          Soluciones de desarrollo diseñadas para resolver necesidades empresariales reales
        </p>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article key={index} className="project-card">
              <div className="project-header">
                <span className="project-icon">{project.icon}</span>
                <h3 className="project-title">{project.title}</h3>
              </div>
              
              <p className="project-description">{project.description}</p>
              
              <div className="project-techs">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects