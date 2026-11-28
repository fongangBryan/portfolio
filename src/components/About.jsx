import { FiGitBranch, FiBox, FiCloud, FiActivity, FiCode } from 'react-icons/fi'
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
  {
    icon: <FiCode />,
    title: 'Développement Web',
    text: 'Conception d\'applications web full-stack : front-end React/Angular, back-end PHP/Laravel, FastAPI et Spring Boot, bases de données SQL.',
  },
]

function About({ isActive }) {
  return (
    <article className={`article about-article ${isActive ? "active" : ""}`}>
      <header>
        <h2 className="h2 article-title">À propos de moi</h2>
      </header>

      <section className="about-text">
        <p>
          Étudiant en Mastère DevOps MLOps Engineer , basé en Île-de-France et
          mobile. Fort d'une année d'expérience professionnelle, je combine des
          compétences d'ingénierie logicielle avec une appétence forte pour
          l'automatisation et l'Infrastructure as Code. Rigoureux, adaptable et
          rodé à la méthodologie Agile (Scrum), je recherche une alternance de
          12 à 24 mois pour participer au maintien des plateformes et à
          l'amélioration de la chaîne de livraison de vos projets.
        </p>
      </section>

      <section className="service">
        <h3 className="h3 service-title">Ce que je fais</h3>

        <ul className="service-list">
          {services.map((s, i) => (
            <li key={i} className="service-item">
              <div className="service-icon-box">{s.icon}</div>
              <div className="service-content-box">
                <h4 className="h4 service-item-title">{s.title}</h4>
                <p className="service-item-text">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

export default About
