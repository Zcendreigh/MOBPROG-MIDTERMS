import { useState } from 'react'
import { FiSend } from 'react-icons/fi'
import Section from '../Section/Section'
import Reveal from '../Reveal/Reveal'
import './Guestbook.css'

const ROLES = ['Student', 'Professor', 'Employer', 'Other']
const MAX_LENGTH = 200

// Rubric #14: Guestbook / comments form built as a React component.
// No saving for now: entries live in React state and disappear when the page is refreshed.
export default function Guestbook() {
  const [form, setForm] = useState({ name: '', role: ROLES[0], message: '' })
  const [entries, setEntries] = useState([])
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const name = form.name.trim()
    const message = form.message.trim()

    if (!name || !message) {
      setError('Please enter your name and a message.')
      return
    }

    const newEntry = {
      id: Date.now(),
      name,
      role: form.role,
      message,
      time: new Date().toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' }),
    }

    setEntries((prev) => [newEntry, ...prev]) // newest first
    setForm((prev) => ({ ...prev, name: '', message: '' }))
    setError('')
  }

  return (
    <Section id="guestbook" title="Guestbook" alt>
      <Reveal>
        <form className="guestbook__form" onSubmit={handleSubmit} noValidate>
          <div className="guestbook__row">
            <div className="guestbook__field">
              <label htmlFor="gb-name">Name</label>
              <input id="gb-name" name="name" type="text" value={form.name} onChange={handleChange} maxLength={50} autoComplete="name" />
            </div>

            <div className="guestbook__field">
              <label htmlFor="gb-role">I am a</label>
              <select id="gb-role" name="role" value={form.role} onChange={handleChange}>
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="guestbook__field">
            <label htmlFor="gb-message">Message</label>
            <textarea id="gb-message" name="message" rows="4" value={form.message} onChange={handleChange} maxLength={MAX_LENGTH} />
            <span className="guestbook__count">
              {form.message.length} / {MAX_LENGTH}
            </span>
          </div>

          {error && (
            <p className="guestbook__error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="btn guestbook__submit">
            <FiSend aria-hidden="true" /> Sign Guestbook
          </button>

          <p className="guestbook__note">Note: messages are not saved yet. They disappear when you refresh the page.</p>
        </form>
      </Reveal>

      <div className="guestbook__entries" aria-live="polite">
        {entries.length === 0 ? (
          <p className="guestbook__empty">No messages yet. Be the first to sign!</p>
        ) : (
          <ul className="guestbook__list">
            {entries.map((entry) => (
              <li key={entry.id} className="guestbook__entry">
                <p className="guestbook__who">
                  <strong>{entry.name}</strong> <span className="guestbook__badge">{entry.role}</span>
                </p>
                <p className="guestbook__message">{entry.message}</p>
                <p className="guestbook__time">{entry.time}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}
