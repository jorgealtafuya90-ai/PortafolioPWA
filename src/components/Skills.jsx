import { useEffect, useRef } from 'react'
import './Skills.css'

function Skills() {
  const skillsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      },
      { threshold: 0.1 }
    )
    if (skillsRef.current) {
      observer.observe(skillsRef.current)
    }
    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      category: 'Desarrollo',
      skills: ['PHP', 'JavaScript', 'HTML', 'CSS'],
      icon: '💻'
    },
    {
      category: 'Bases de Datos',
      skills: ['PostgreSQL', 'Oracle', 'MySQL'],
      icon: '🗄️'
    },
    {
      category: 'Infraestructura',
      skills: ['Proxmox', 'Linux', 'Redes'],
      icon: '🖧'
    },
    {
      category: 'Automatización',
      skills: ['Python', 'ETL', 'Bash'],
      icon: '⚡'
    },
    {
      category: 'Monitoreo',
      skills: ['Zabbix', 'Telegram', 'SNMP'],
      icon: '👁️'
    }
  ]

  return (
    <section id="skills" className="skills" ref={skillsRef}>
      <div className="container">
        <h2 className="section-title">Habilidades Técnicas</h2>
        <p className="section-subtitle">
          Tecnologías y herramientas que domino para crear soluciones completas
        </p>
        
        <div className="skills-grid">
          {skillCategories.map((cat, index) => (
            <div key={index} className="skill-category">
              <div className="category-header">
                <span className="category-icon">{cat.icon}</span>
                <h3 className="category-title">{cat.category}</h3>
              </div>
              
              <ul className="skill-list">
                {cat.skills.map((skill, i) => (
                  <li key={i} className="skill-item">
                    <span className="skill-name">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills