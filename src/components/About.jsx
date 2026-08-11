import { FiGitBranch, FiBox, FiCloud, FiActivity } from 'react-icons/fi'
import './About.css'

const services = [
  {
    icon: <FiGitBranch />,
    title: 'CI/CD & Industrialisation',
    text: 'Mise en place de pipelines CI/CD avec GitHub Actions : build, tests, packaging et gestion des releases automatisés.',
  },
  {
    icon: <FiBox />,
    title: 'Conteneurisation & Orchestration',
    text: 'Conteneurisation Docker et orchestration Kubernetes, registres d\'artefacts, Nginx Ingress Controller.',
  },
  {
    icon: <FiCloud />,
    title: 'Cloud & Infrastructure as Code',
    text: 'Déploiements sur AWS (EC2, S3, IAM, RDS), gestion des environnements Dev/Test/Recette, Infrastructure as Code.',
  },
  {
    icon: <FiActivity />,
    title: 'Supervision & Développement',
    text: 'Supervision avec Prometheus/Grafana et développement d\'APIs REST avec FastAPI, Spring Boot et Angular.',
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
          Étudiant en Mastère DevOps MLOps à l'ESSIN (Paris), basé à Cergy en Île-de-France, avec 2 années
          d'expérience professionnelle, je recherche une alternance de 12 à 24 mois à partir de septembre pour
          intégrer une équipe DevOps. Solide maîtrise de l'industrialisation logicielle (CI/CD avec GitHub Actions,
          Docker & Kubernetes, supervision Grafana/Prometheus), de Linux et du scripting (Python, Bash).
        </p>
        <p>
          Je combine des compétences d'ingénierie logicielle (Java, Python, APIs REST) avec une appétence forte
          pour l'automatisation et l'Infrastructure as Code. Rigoureux, adaptable et rodé à la méthodologie Agile
          (Scrum), je souhaite participer activement au maintien des plateformes et à l'amélioration de la chaîne
          de livraison.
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
