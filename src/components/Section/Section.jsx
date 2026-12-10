import Reveal from '../Reveal/Reveal'
import './Section.css'

// Shared wrapper so every section has the same spacing and heading style.
// alt = true gives the section a light gray background.
export default function Section({ id, title, alt = false, children }) {
  return (
    <section id={id} className={`section ${alt ? 'section--alt' : ''}`.trim()} aria-labelledby={`${id}-title`}>
      <div className="section__inner">
        <Reveal>
          <h2 id={`${id}-title`} className="section__title">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
