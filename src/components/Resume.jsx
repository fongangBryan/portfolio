import { FiBook, FiBriefcase } from 'react-icons/fi'
import './Resume.css'

const education = [
  {
    title: 'Mastère DevOps MLOps — ESSIN, Paris',
    period: '2026 – 2028',
    description: 'Formation en alternance alliant Cloud (AWS, Azure, GCP), automatisation CI/CD (Jenkins, GitLab CI, Docker, Kubernetes, Ansible, Terraform) et MLOps (MLflow, Kubeflow, Prometheus/Grafana).',
  },
  {
    title: 'Bachelor Administration DevOps & Développement Full Stack — École-IT, Amiens',
    period: '2025 – 2026',
    description: 'Industrialisation & CI/CD, conteneurisation Docker/Kubernetes, Cloud AWS, automatisation des tests, APIs avancées, gestion de données & Business Intelligence.',
  },
  {
    title: 'Licence professionnelle Conception et Développement d\'Applications — IUSJ',
    period: '2022 – 2025',
    description: 'Génie logiciel, développement orienté objet (Java, Python), bases de données PostgreSQL/MySQL, systèmes Linux & réseaux.',
  },
]

const experience = [
  {
    title: 'Stagiaire Développeur & Industrialisation — TIAG Consulting (Triel-sur-Seine)',
    period: '02/2026 – 06/2026',
    description: 'Backend REST FastAPI/SQLAlchemy 2.0/PostgreSQL pour une app d\'arbres généalogiques. Pipeline CI/CD automatisé (build/test/push/déploiement Docker sur EC2), Elastic IP, Security Groups AWS.',
  },
  {
    title: 'Stagiaire Développeur Full Stack & Data — ITIAD (Yaoundé)',
    period: '04/2025 – 07/2025',
    description: 'API REST asynchrone pour l\'extraction et l\'analyse automatique de données techniques. Intégration Tesseract OCR et modules de reconnaissance visuelle. Travail en équipe Agile (Scrum).',
  },
  {
    title: 'Stagiaire Développeur Full Stack — MICK-MAQ (Yaoundé)',
    period: '06/2024 – 08/2024',
    description: 'Plateforme de gestion (Spring Boot + PostgreSQL). Authentification sécurisée JWT, modélisation et optimisation des requêtes de bases de données relationnelles.',
  },
]

const skills = [
  { name: 'CI/CD (GitHub Actions)', value: 75 },
  { name: 'Docker & Kubernetes', value: 72 },
  { name: 'AWS (EC2, S3, IAM, RDS)', value: 70 },
  { name: 'Linux & Bash', value: 75 },
  { name: 'Prometheus / Grafana', value: 65 },
  { name: 'Python (FastAPI, Django)', value: 78 },
  { name: 'Java / Spring Boot', value: 68 },
  { name: 'PHP / Laravel', value: 65 },
  { name: 'TypeScript / Angular / React', value: 70 },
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
