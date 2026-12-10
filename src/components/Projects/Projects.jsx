import Section from '../Section/Section'
import Reveal from '../Reveal/Reveal'
import { profile } from '../../data/profile'
import './Projects.css'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="projects__grid">
        {profile.projects.map((project, index) => (
          <Reveal key={project.title} as="article" delay={index * 120} className="projects__card">
            <h3 className="projects__title">{project.title}</h3>
            <p className="projects__desc">{project.description}</p>

            <ul className="projects__tags">
              {project.tags.map((tag) => (
                <li key={tag} className="projects__tag">
                  {tag}
                </li>
              ))}
            </ul>

            {project.link && (
              <a className="projects__link" href={project.link} target="_blank" rel="noopener noreferrer">
                View project &rarr;
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
