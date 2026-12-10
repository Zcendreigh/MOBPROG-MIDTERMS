import Navigation from './components/Navigation/Navigation'
import Profile from './components/Profile/Profile'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience/Experience'
import Hobbies from './components/Hobbies/Hobbies'
import Goals from './components/Goals/Goals'
import Gallery from './components/Gallery/Gallery'
import Guestbook from './components/Guestbook/Guestbook'
import Contacts from './components/Contacts/Contacts'
import Footer from './components/Footer/Footer'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navigation />

      <div className="layout">
        <main id="main">
          <Profile />
          <Skills />
          <Projects />
          <Experience />
          <Hobbies />
          <Goals />
          <Gallery />
          <Guestbook />
          <Contacts />
        </main>
        <Footer />
      </div>
    </>
  )
}
