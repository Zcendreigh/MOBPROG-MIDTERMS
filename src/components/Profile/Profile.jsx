import Reveal from '../Reveal/Reveal'
import { profile } from '../../data/profile'
import { asset } from '../../utils/assetPath'
import './Profile.css'

export default function Profile() {
  return (
    <section id="profile" className="profile" aria-labelledby="profile-name">
      <div className="profile__inner">
        <Reveal className="profile__photo-wrap">
          <img
            className="profile__photo"
            src={asset(profile.photo)}
            alt={`Photo of ${profile.name}`}
            width="260"
            height="260"
          />
        </Reveal>

        <Reveal delay={150} className="profile__text">
          <p className="profile__eyebrow">About Me</p>
          <h1 id="profile-name" className="profile__name">
            {profile.name}
          </h1>
          <p className="profile__role">
            {profile.title} &middot; {profile.school}
          </p>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="profile__bio">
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
