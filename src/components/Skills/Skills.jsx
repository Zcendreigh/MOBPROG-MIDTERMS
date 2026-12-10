import Section from '../Section/Section'
import Reveal from '../Reveal/Reveal'
import { profile } from '../../data/profile'
import './Skills.css'

export default function Skills() {
  return (
    <Section id="skills" title="Skills" alt>
      <div className="skills__grid">
        {profile.skills.map((group, index) => (
          <Reveal key={group.category} delay={index * 120} className="skills__card">
            <h3 className="skills__heading">{group.category}</h3>
            <ul className="skills__list">
              {group.items.map((skill) => (
                <li key={skill} className="skills__chip">
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
