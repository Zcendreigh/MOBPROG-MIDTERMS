import { FiUser, FiCode, FiFolder, FiBriefcase, FiHeart, FiTarget, FiImage, FiMessageSquare, FiPhone } from 'react-icons/fi'
import useActiveSection from '../../hooks/useActiveSection'
import './Navigation.css'

const NAV_ITEMS = [
  { id: 'profile', label: 'About Me', Icon: FiUser },
  { id: 'skills', label: 'Skills', Icon: FiCode },
  { id: 'projects', label: 'Projects', Icon: FiFolder },
  { id: 'experience', label: 'Experience', Icon: FiBriefcase },
  { id: 'hobbies', label: 'Hobbies', Icon: FiHeart },
  { id: 'goals', label: 'Goals', Icon: FiTarget },
  { id: 'gallery', label: 'Gallery', Icon: FiImage },
  { id: 'guestbook', label: 'Guestbook', Icon: FiMessageSquare },
  { id: 'contacts', label: 'Contacts', Icon: FiPhone },
]

const NAV_IDS = NAV_ITEMS.map((item) => item.id)

export default function Navigation() {
  const active = useActiveSection(NAV_IDS)

  return (
    <nav className="nav" aria-label="Main navigation">
      <ul className="nav__list">
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`nav__link ${active === id ? 'is-active' : ''}`}
              aria-label={label}
              aria-current={active === id ? 'true' : undefined}
            >
              <Icon aria-hidden="true" />
              <span className="nav__tooltip" aria-hidden="true">
                {label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
