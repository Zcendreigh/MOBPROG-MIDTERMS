import { FiUser, FiCode, FiFolder, FiBriefcase, FiMessageSquare, FiPhone } from 'react-icons/fi'
import useActiveSection from '../../hooks/useActiveSection'
import './Sidebar.css'

// Order here = order of the icons = order of the sections on the page.
const NAV_ITEMS = [
  { id: 'about', label: 'About Me', Icon: FiUser },
  { id: 'skills', label: 'Skills', Icon: FiCode },
  { id: 'projects', label: 'Projects', Icon: FiFolder },
  { id: 'experience', label: 'Experience', Icon: FiBriefcase },
  { id: 'guestbook', label: 'Guestbook', Icon: FiMessageSquare },
  { id: 'contacts', label: 'Contacts', Icon: FiPhone },
]

const NAV_IDS = NAV_ITEMS.map((item) => item.id)

export default function Sidebar() {
  const active = useActiveSection(NAV_IDS)

  return (
    <nav className="sidebar" aria-label="Main navigation">
      <ul className="sidebar__list">
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`sidebar__link ${active === id ? 'is-active' : ''}`}
              aria-label={label}
              aria-current={active === id ? 'true' : undefined}
            >
              <Icon aria-hidden="true" />
              <span className="sidebar__tooltip" aria-hidden="true">
                {label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
