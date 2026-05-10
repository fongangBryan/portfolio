import './Navbar.css'

const NAV_LABELS = {
  about: 'About',
  resume: 'Resume',
  portfolio: 'Portfolio',
  contact: 'Contact',
}

function Navbar({ activePage, onNavigate, pages }) {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        {pages.map(page => (
          <li key={page} className="navbar-item">
            <button
              className={`navbar-link ${activePage === page ? 'active' : ''}`}
              onClick={() => {
                onNavigate(page)
                window.scrollTo(0, 0)
              }}
            >
              {NAV_LABELS[page]}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
