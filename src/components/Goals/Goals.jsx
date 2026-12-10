import Section from '../Section/Section'
import Reveal from '../Reveal/Reveal'
import { profile } from '../../data/profile'
import './Goals.css'

export default function Goals() {
  return (
    <Section id="goals" title="Goals in Life" alt>
      <ol className="goals__list">
        {profile.goals.map((goal, index) => (
          <li key={goal}>
            <Reveal delay={index * 120} className="goals__card">
              <span className="goals__number">{String(index + 1).padStart(2, '0')}</span>
              <p className="goals__text">{goal}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
