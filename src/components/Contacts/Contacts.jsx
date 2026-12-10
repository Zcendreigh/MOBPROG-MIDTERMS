import { FiMail, FiPhone, FiGithub, FiLinkedin, FiFacebook, FiMapPin } from 'react-icons/fi'
import Section from '../Section/Section'
import Reveal from '../Reveal/Reveal'
import { profile } from '../../data/profile'
import './Contacts.css'

const ICONS = {
  email: FiMail,
  phone: FiPhone,
  github: FiGithub,
  linkedin: FiLinkedin,
  facebook: FiFacebook,
  location: FiMapPin,
}

export default function Contacts() {
  return (
    <Section id="contacts" title="Contacts">
      <ul className="contacts__grid">
        {profile.contacts.map((contact, index) => {
          const Icon = ICONS[contact.type] || FiMail
          const isExternal = contact.href.startsWith('http')

          const content = (
            <>
              <span className="contacts__icon">
                <Icon aria-hidden="true" />
              </span>
              <span className="contacts__text">
                <span className="contacts__label">{contact.label}</span>
                <span className="contacts__value">{contact.value}</span>
              </span>
            </>
          )

          return (
            <li key={contact.label}>
              <Reveal delay={index * 80}>
                {contact.href ? (
                  <a
                    className="contacts__card"
                    href={contact.href}
                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {content}
                  </a>
                ) : (
                  <div className="contacts__card">{content}</div>
                )}
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
