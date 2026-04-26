import { useEffect, useRef } from 'react'
import './Contact.css'

function Contact() {
  const contactRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      },
      { threshold: 0.1 }
    )
    if (contactRef.current) {
      observer.observe(contactRef.current)
    }
    return () => observer.disconnect()
  }, [])

  const contacts = [
    {
      name: 'Email',
      value: 'altafuya-09jorge@hotmail.com',
      icon: '✉️',
      link: 'mailto:altafuya-09jorge@hotmail.com'
    },
    {
      name: 'Teléfono',
      value: '+593 99 308 3805',
      icon: '📱',
      link: 'tel:+593993083805'
    },
    {
      name: 'LinkedIn',
      value: 'linkedin.com/in/jorge-altafuya-853402142',
      icon: '💼',
      link: 'www.linkedin.com/in/jorge-altafuya-853402142',
      external: true
    }
  ]

  return (
    <section id="contact" className="contact" ref={contactRef}>
      <div className="container">
        <h2 className="section-title">Contacto</h2>
        <p className="section-subtitle">
          ¿Interesado en trabajar juntos? Contáctame por cualquiera de estos medios
        </p>
        
        <div className="contact-grid">
          {contacts.map((item, index) => (
            <a 
              key={index}
              href={item.link}
              className="contact-card"
              target={item.external ? '_blank' : '_self'}
              rel={item.external ? 'noopener noreferrer' : undefined}
            >
              <span className="contact-icon">{item.icon}</span>
              <div className="contact-info">
                <span className="contact-label">{item.name}</span>
                <span className="contact-value">{item.value}</span>
              </div>
            </a>
          ))}
        </div>
        
        <div className="contact-cta">
          <p>También puedes escribirme directamente a:</p>
          <a href="mailto:altafuya-09jorge@hotmail.com" className="email-link">
            altafuya-09jorge@hotmail.com
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact