import { FiBook, FiBriefcase } from 'react-icons/fi'
import './Resume.css'

const education = [
  {
    title: 'Informatique — ECOLE-IT Amiens',
    period: '11/2025 – En cours',
    description: 'Automatisation CI/CD et déploiement. Optimisation des APIs, gestion de données, Business Intelligence et tests.',
  },
  {
    title: 'Licence professionnelle Informatique — IUSJ Cameroun',
    period: '09/2022 – 07/2025',
    description: 'Langages : Python, Java, PHP, C. Frameworks : Django, Angular, SpringBoot. Projets académiques variés en développement web et logiciel.',
  },
]

const experience = [
  {
    title: 'Stagiaire Développeur — ITIAD (Yaoundé)',
    period: '04/2025 – 07/2025',
    description: 'Développement d\'une API REST avec FastAPI et architecture ASGI. Implémentation OCR avec Tesseract pour extraction de données. Intégration d\'un système de reconnaissance faciale.',
  },
  {
    title: 'Stagiaire Développeur — MICK-MAQ (Yaoundé)',
    period: '06/2024 – 08/2024',
    description: 'Application de gestion de pharmacies (SpringBoot + Angular). API RESTful sécurisée avec JWT. Persistence avec Spring Data JPA et Hibernate. UI avec Angular Material.',
  },
]

const skills = [
  { name: 'Django / Laravel / Angular', value: 72 },
  { name: 'FastAPI / API REST', value: 75 },
  { name: 'Java / Spring Boot', value: 68 },
  { name: 'Python', value: 78 },
  { name: 'Spring Security / JWT', value: 65 },
  { name: 'Ionic / Développement Mobile', value: 60 },
  { name: 'ORM (Hibernate, JPA)', value: 65 },
]

function TimelineSection({ icon, title, items }) {
  return (
    <section className="timeline">
      <div className="title-wrapper">
        <div className="icon-box">{icon}</div>
        <h3 className="h3">{title}</h3>
      </div>
      <ol className="timeline-list">
        {items.map((item, i) => (
          <li key={i} className="timeline-item">
            <h4 className="h4 timeline-item-title">{item.title}</h4>
            <span>{item.period}</span>
            <p className="timeline-text">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Resume({ isActive }) {
  return (
    <article className={`article ${isActive ? 'active' : ''}`}>
      <header>
        <h2 className="h2 article-title">Resume</h2>
      </header>

      <TimelineSection icon={<FiBook />} title="Formation" items={education} />
      <TimelineSection icon={<FiBriefcase />} title="Expérience" items={experience} />

      <section className="skill">
        <h3 className="h3 skills-title">Mes compétences</h3>
        <ul className="skills-list content-card">
          {skills.map((skill, i) => (
            <li key={i} className="skills-item">
              <div className="title-wrapper">
                <h5 className="h5">{skill.name}</h5>
                <data value={skill.value}>{skill.value}%</data>
              </div>
              <div className="skills-progress-bg">
                <div
                  className="skills-progress-fill"
                  style={{ width: `${skill.value}%` }}
                ></div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default Resume
