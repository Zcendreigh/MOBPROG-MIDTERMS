import Reveal from '../Reveal/Reveal'
import { profile } from '../../data/profile'
import { asset } from '../../utils/assetPath'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-name">
      <div className="about__inner">
        <Reveal className="about__photo-wrap">
          <img
            className="about__photo"
            src={asset(profile.photo)}
            alt={`Photo of ${profile.name}`}
            width="260"
            height="260"
          />
        </Reveal>

        <Reveal delay={150} className="about__text">
          <p className="about__eyebrow">About Me</p>
          <h1 id="about-name" className="about__name">
            {profile.name}
          </h1>
          <p className="about__role">
            {profile.title} &middot; {profile.school}
          </p>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="about__bio">
              {paragraph}
            </p>
          ))}
          <a className="btn" href="#contacts">
            Contact Me
          </a>
        </Reveal>
      </div>
    </section>
  )
}
