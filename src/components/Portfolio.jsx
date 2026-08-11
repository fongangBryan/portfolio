import { useState } from 'react'
import { FiEye } from 'react-icons/fi'
import { IoChevronDown } from 'react-icons/io5'
import geneaTreeImg from '../assets/genealogie-app.png'
import './Portfolio.css'

const projects = [
  {
    title: 'Application d\'arbres généalogiques',
    category: 'devops',
    categoryLabel: 'DevOps & Cloud',
    tags: ['FastAPI', 'Angular', 'Docker', 'AWS EC2', 'CI/CD'],
    description: 'App web de création et visualisation d\'arbres généalogiques : backend FastAPI/SQLAlchemy/PostgreSQL, frontend Angular, pipeline CI/CD Docker déployé sur AWS EC2. Réalisé en stage chez TIAG Consulting.',
    link: 'https://genealogie-app.com',
    image: geneaTreeImg,
  },
  {
    title: 'API REST + OCR + Reconnaissance faciale',
    category: 'api',
    categoryLabel: 'API & Backend',
    tags: ['FastAPI', 'Python', 'Tesseract', 'ASGI'],
    description: 'API REST avec FastAPI, OCR via Tesseract et reconnaissance faciale. Réalisé en stage chez ITIAD.',
    link: 'https://github.com/fongangBryan',
  },
  {
    title: 'Gestion de pharmacies',
    category: 'web',
    categoryLabel: 'Web Development',
    tags: ['Spring Boot', 'Angular', 'JWT', 'Hibernate'],
    description: 'Application full-stack de gestion de pharmacies avec SpringBoot + Angular, sécurisée par JWT.',
    link: 'https://github.com/fongangBryan',
  },
]

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'DevOps & Cloud', value: 'devops' },
  { label: 'API & Backend', value: 'api' },
  { label: 'Web Development', value: 'web' },
]

function Portfolio({ isActive }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectOpen, setSelectOpen] = useState(false)

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  const activeLabel = FILTERS.find(f => f.value === activeFilter)?.label ?? 'All'

  return (
    <article className={`article ${isActive ? 'active' : ''}`}>
      <header>
        <h2 className="h2 article-title">Portfolio</h2>
      </header>

      <section className="projects">
        <ul className="filter-list">
          {FILTERS.map(f => (
            <li key={f.value} className="filter-item">
              <button
                className={activeFilter === f.value ? 'active' : ''}
                onClick={() => setActiveFilter(f.value)}
              >
                {f.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="filter-select-box">
          <button
            className={`filter-select ${selectOpen ? 'active' : ''}`}
            onClick={() => setSelectOpen(o => !o)}
          >
            <div className="select-value">{activeLabel}</div>
            <div className="select-icon">
              <IoChevronDown />
            </div>
          </button>

          {selectOpen && (
            <ul className="select-list open">
              {FILTERS.map(f => (
                <li key={f.value} className="select-item">
                  <button
                    onClick={() => {
                      setActiveFilter(f.value)
                      setSelectOpen(false)
                    }}
                  >
                    {f.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <ul className="project-list">
          {filtered.map((project, i) => (
            <li key={i} className="project-item active">
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <FiEye />
                  </div>
                  {project.image ? (
                    <img src={project.image} alt={project.title} loading="lazy" />
                  ) : (
                    <div className="project-placeholder">
                      <div className="project-tags">
                        {project.tags.map(tag => (
                          <span key={tag} className="project-tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </figure>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-category">{project.categoryLabel}</p>
                <p className="project-desc">{project.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default Portfolio
