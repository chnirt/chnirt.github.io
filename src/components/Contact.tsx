import { type FormEvent, type KeyboardEvent, useState } from 'react'
import { EMAIL, profile } from '../data/site'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const send = () => {
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()
    if (!trimmedMessage) return

    const subject = encodeURIComponent(
      trimmedName ? `Portfolio ping from ${trimmedName}` : 'Portfolio ping',
    )
    const signature = [trimmedName, trimmedEmail ? `<${trimmedEmail}>` : '']
      .filter(Boolean)
      .join(' ')
    const body = encodeURIComponent(
      trimmedMessage + (signature ? `\n\n— ${signature}` : ''),
    )
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    send()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key !== 'Enter') return
    const target = event.target
    if (target instanceof HTMLTextAreaElement) {
      if (event.shiftKey) return
      event.preventDefault()
      send()
      return
    }
    if (target instanceof HTMLInputElement) {
      event.preventDefault()
      send()
    }
  }

  return (
    <section className="row section" id="contact">
      <div>
        <p className="label">Contact</p>
        <p className="lede">You can contact me using the form or via the links below.</p>
      </div>

      <form className="contact-form" onSubmit={onSubmit} onKeyDown={onKeyDown}>
        <div className="contact-form__row">
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="Message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <div className="contact-form__actions">
          <button type="submit">Send message</button>
          <span className="contact-form__hint">or ↵ Enter to send</span>
        </div>
      </form>

      <ul className="social">
        <li>
          <a href={`mailto:${EMAIL}`}>
            <span>Email</span>
            <strong>{EMAIL}</strong>
          </a>
        </li>
        <li>
          <a href={profile.x} target="_blank" rel="noreferrer">
            <span>X.com</span>
            <strong>@{profile.xHandle}</strong>
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <strong>@{profile.handle}</strong>
          </a>
        </li>
        <li>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            <strong>/in/{profile.handle}</strong>
          </a>
        </li>
      </ul>
    </section>
  )
}
