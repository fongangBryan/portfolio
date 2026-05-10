import { FiCode, FiServer, FiSmartphone, FiDatabase } from 'react-icons/fi'
import './About.css'

const services = [
  {
    icon: <FiCode />,
    title: 'Développement Web',
    text: 'Conception et développement d\'applications web modernes avec Django, Laravel et Angular.',
  },
  {
    icon: <FiServer />,
    title: 'API REST',
    text: 'Conception d\'APIs RESTful robustes avec FastAPI et Spring Boot, sécurisées par JWT.',
  },
  {
    icon: <FiSmartphone />,
    title: 'Développement Mobile',
    text: 'Développement d\'applications mobiles cross-platform avec le framework Ionic.',
  },
  {
    icon: <FiDatabase />,
    title: 'Backend & Base de données',
    text: 'Gestion de la persistance avec Spring Data JPA, Hibernate et intégration ORM.',
  },
]

function About({ isActive }) {
  return (
    <article className={`article about-article ${isActive ? 'active' : ''}`}>
      <header>
        <h2 className="h2 article-title">À propos de moi</h2>
      </header>

      <section className="about-text">
        <p>
          Étudiant en informatique passionné et déterminé, actuellement en formation à Ecole-IT à Amiens,
          à la recherche d'une alternance pour contribuer concrètement à des projets techniques innovants et appliquer mes connaissances académiques. Compétences en développement
          web et intégration de systèmes, avec un intérêt marqué pour les technologies innovantes.
        </p>
        <p>
          Sens du travail d'équipe et rigueur dans mon approche, je m'investis pleinement dans chaque projet
          pour livrer des solutions fonctionnelles, performantes et bien structurées. Mon objectif est de
          contribuer à des projets ambitieux tout en continuant à monter en compétences.
        </p>
      </section>

      <section className="service">
        <h3 className="h3 service-title">Ce que je fais</h3>

        <ul className="service-list">
          {services.map((s, i) => (
            <li key={i} className="service-item">
              <div className="service-icon-box">
                {s.icon}
              </div>
              <div className="service-content-box">
                <h4 className="h4 service-item-title">{s.title}</h4>
                <p className="service-item-text">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default About
