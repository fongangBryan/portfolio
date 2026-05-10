import { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import About from './components/About'
import Resume from './components/Resume'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'

const pages = ['about', 'resume', 'portfolio', 'contact']

function App() {
  const [activePage, setActivePage] = useState('about')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <main>
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />

      <div className="main-content">
        <Navbar activePage={activePage} onNavigate={setActivePage} pages={pages} />

        <About isActive={activePage === 'about'} />
        <Resume isActive={activePage === 'resume'} />
        <Portfolio isActive={activePage === 'portfolio'} />
        <Contact isActive={activePage === 'contact'} />
      </div>
    </main>
  )
}

export default App
