import { FiMail, FiPhone, FiMapPin, FiDownload } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import { FaLinkedin } from "react-icons/fa";
import { IoChevronDown } from 'react-icons/io5'
import avatarImg from '../assets/avatar.png'
import './Sidebar.css'

function Sidebar({ isOpen, onToggle }) {
  return (
    <aside className={`sidebar ${isOpen ? 'active' : ''}`}>
      <div className="sidebar-info">
        <figure className="avatar-box">
          <img src={avatarImg} alt="Bryan Fongang" width="80" />
        </figure>

        <div className="info-content">
          <h1 className="name">Bryan Fongang</h1>
          <p className="title">Développeur FullStack & Alternant DevOps</p>
        </div>

        <button className="info-more-btn" onClick={onToggle}>
          <span>Show Contacts</span>
          <IoChevronDown />
        </button>
      </div>

      <div className="sidebar-info-more">
        <div className="separator"></div>

        <ul className="contacts-list">
          <li className="contact-item">
            <div className="icon-box">
              <FiMail />
            </div>
            <div className="contact-info">
              <p className="contact-title">Email</p>
              <a href="mailto:pol.fongang@gmail.com" className="contact-link">
                pol.fongang@gmail.com
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <FiPhone />
            </div>
            <div className="contact-info">
              <p className="contact-title">Téléphone</p>
              <a href="tel:+33698425198" className="contact-link">
                +33 6 98 42 51 98
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <FiMapPin />
            </div>
            <div className="contact-info">
              <p className="contact-title">Localisation</p>
              <address>Cergy, Île-de-France</address>
            </div>
          </li>
        </ul>

        <div className="separator"></div>

        <ul className="social-list">
          <li className="social-item">
            <a
              href="https://github.com/fongangBryan"
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/bryan-fongang-a2a835284/"
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              title="Linkedin"
            >
              <FaLinkedin />
            </a>
          </li>
        </ul>

        <a
          href="/Bryan_Fongang_CV_DevOps.pdf"
          download="Bryan_Fongang_CV_DevOps.pdf"
          className="cv-download-btn"
        >
          <FiDownload />
          <span>Télécharger mon CV</span>
        </a>
      </div>
    </aside>
  )
}

export default Sidebar
