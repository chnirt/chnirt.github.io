import { personalHighlight, profile } from '../data/site'

export function Personal() {
  return (
    <section className="row section" id="personal">
      <div>
        <p className="label">Personal</p>
        <p className="lede">{profile.personal}</p>
      </div>

      <a className="personal-card" href={personalHighlight.href} target="_blank" rel="noreferrer">
        <div>
          <strong>{personalHighlight.title}</strong>
          <span>{personalHighlight.subtitle}</span>
        </div>
        <em>{personalHighlight.cta}</em>
      </a>
    </section>
  )
}
