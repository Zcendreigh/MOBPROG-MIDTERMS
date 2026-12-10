import Section from '../Section/Section'
import Reveal from '../Reveal/Reveal'
import { profile } from '../../data/profile'
import './Hobbies.css'

export default function Hobbies() {
  return (
    <Section id="hobbies" title="Hobbies & Interests">
      <div className="hobbies__grid">
        {profile.hobbies.map((hobby, index) => (
          <Reveal key={hobby.title} delay={index * 120} className="hobbies__card">
            <h3 className="hobbies__heading">{hobby.title}</h3>
            <ul className="hobbies__list">
              {hobby.items.map((item) => (
                <li key={item} className="hobbies__chip">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
