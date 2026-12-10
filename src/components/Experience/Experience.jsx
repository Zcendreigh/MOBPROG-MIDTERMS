import Section from '../Section/Section'
import Reveal from '../Reveal/Reveal'
import { profile } from '../../data/profile'
import './Experience.css'

export default function Experience() {
  return (
    <Section id="experience" title="Experience" alt>
      <ol className="experience__list">
        {profile.experience.map((job, index) => (
          <li key={`${job.role}-${job.period}`} className="experience__item">
            <Reveal delay={index * 120}>
              <h3 className="experience__role">{job.role}</h3>
              <p className="experience__meta">
                {job.org} &middot; {job.period}
              </p>
              <ul className="experience__points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
