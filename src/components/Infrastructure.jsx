import { useEffect, useRef } from 'react'
import './Infrastructure.css'

function Infrastructure() {
  const infraRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      },
      { threshold: 0.1 }
    )
    if (infraRef.current) {
      observer.observe(infraRef.current)
    }
    return () => observer.disconnect()
  }, [])

  const systems = [
    {
      category: 'Infraestructura y Virtualización',
      title: 'Proxmox VE',
      description: 'Administración de contenedores y máquinas virtuales en entorno enterprise. Configuración de clusters y alta disponibilidad.',
      icon: '🖥️'
    },
    {
      category: 'Redes',
      title: 'Configuración de Redes y Servicios',
      description: 'Implementación de NAT, DNS, DHCP y servicios de red.',
      icon: '🌐'
    },
    {
      category: 'Transferencia Segura',
      title: 'Servidor SFTP',
      description: 'Implementación de SFTP en Linux con usuarios restringidos, chroot y acceso seguro mediante NAT.',
      icon: '🔒'
    },
    {
      category: 'Monitoreo',
      title: 'Zabbix',
      description: 'Supervisión de servidores, servicios y centralitas PBX. Alertas en tiempo real via Telegram y dashboard personalizados.',
      icon: '📈'
    },
    {
      category: 'Telefonía',
      title: 'PBX Issabel',
      description: 'Integración de centralita telefónica con dashboards PHP. Métricas en tiempo real y gestión de llamadas.',
      icon: '📞'
    },
    {
      category: 'Gestión Documental',
      title: 'Sistema de Gestión Documental',
      description: 'Desarrollo PHP + PostgreSQL con automatización Python. digitalizacion, categorización y flujo de documentos.',
      icon: '📄'
    },
    {
      category: 'Educación',
      title: 'Moodle LMS',
      description: 'Implementación en contenedor Linux. Gestión de usuarios, roles, cursos y plataforma educativa corporativa.',
      icon: '🎓'
    }
  ]

  return (
    <section id="infrastructure" className="infrastructure" ref={infraRef}>
      <div className="container">
        <h2 className="section-title">Infraestructura y Desarrollo</h2>
        <p className="section-subtitle">
          Portafolio técnico combinando administración de sistemas con desarrollo de soluciones
        </p>
        
        <div className="infra-grid">
          {systems.map((system, index) => (
            <article key={index} className="infra-card">
              <div className="infra-header">
                <span className={`infra-icon ${system.category.toLowerCase().replace(/[^a-z]/g, '-')}`}>
                  {system.icon}
                </span>
                <span className="infra-category">{system.category}</span>
              </div>
              
              <h3 className="infra-title">{system.title}</h3>
              <p className="infra-description">{system.description}</p>
            </article>
          ))}
        </div>
        
        <div className="infra-summary">
          <div className="summary-card">
            <h3>Experiencia Integral</h3>
            <p>
              Capacidad única para desarrollar aplicaciones y desplegarlas en infraestructura propia, 
              desde el servidor hasta el código.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Infrastructure