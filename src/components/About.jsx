import { useEffect, useRef } from 'react'
import './About.css'

function About() {
  const aboutRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      },
      { threshold: 0.1 }
    )
    if (aboutRef.current) {
      observer.observe(aboutRef.current)
    }
    return () => observer.disconnect()
  }, [])

  const skills = [
    { icon: '⚙️', title: 'Desarrollo Backend', desc: 'PHP, JavaScript, sistemas empresariales' },
    { icon: '🖥️', title: 'Infraestructura', desc: 'Proxmox, Linux, virtualización' },
    { icon: '📊', title: 'Datos y ETL', desc: 'PostgreSQL, MySQL, procesos ETL' },
    { icon: '🌐', title: 'Redes y Seguridad', desc: 'NAT, firewall, DNS, monitoreo' }
  ]

  return (
    <section id="about" className="about" ref={aboutRef}>
      <div className="container">
        <h2 className="section-title">Sobre Mí</h2>
        <p className="section-subtitle">
          Un profesional versátil que combina desarrollo de software con administración de infraestructura
        </p>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              Soy Ingeniero en Ciencias de la Computación con más de 3 años de experiencia en el desarrollo 
              de soluciones empresariales y administración de infraestructura tecnológica. 
              Mi enfoque único combina el desarrollo backend robusto con la capacidad 
              de diseñar e implementar arquitecturas de infraestructura sólidas.
            </p>
            <p>
              He desarrollado sistemas críticos como CRMs, dashboards de negocios, 
              procesos ETL y sistemas de gestión documental. Paralelamente, he implementado 
              y administrado entornos de virtualización con Proxmox, sistemas de monitoreo 
              con Zabbix, centralitas telefónicas y plataformas educativas.
            </p>
            <p>
              Mi filosofía se basa en crear soluciones que no solo funcionan, sino que 
              son mantenibles, escalables y capaces de crecer con las necesidades del negocio.
            </p>
          </div>
          
          <div className="about-skills">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <span className="skill-icon">{skill.icon}</span>
                <h3 className="skill-title">{skill.title}</h3>
                <p className="skill-desc">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About