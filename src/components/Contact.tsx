import { type FormEvent, useState } from 'react'
import { EMAIL, profile } from '../data/site'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio ping from ${name.trim()}`)
    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} <${email.trim()}>`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section className="row section" id="contact">
      <div>
        <p className="label">Contact</p>
        <p className="lede">You can contact me using the form or via the links below.</p>
      </div>

      <form className="contact-form" onSubmit={onSubmit}>
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <textarea
          name="message"
          rows={5}
          required
          placeholder="Message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <button type="submit">Send message</button>
      </form>

      <ul className="social">
        <li>
          <a href={`mailto:${EMAIL}`}>
            <span>Email</span>
            <strong>{EMAIL}</strong>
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
