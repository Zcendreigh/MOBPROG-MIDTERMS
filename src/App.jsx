import Sidebar from './components/Sidebar/Sidebar'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience/Experience'
import Guestbook from './components/Guestbook/Guestbook'
import Contacts from './components/Contacts/Contacts'
import Footer from './components/Footer/Footer'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Sidebar />

      <div className="layout">
        <main id="main">
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Guestbook />
          <Contacts />
        </main>
        <Footer />
      </div>
    </>
  )
}
