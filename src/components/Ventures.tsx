import { ventures } from '../data/site'

export function Ventures() {
  return (
    <section className="row section" id="ventures">
      <p className="label">Ventures</p>
      <ul className="venture-list">
        {ventures.map((item) => (
          <li key={item.name}>
            <a href={item.href} target="_blank" rel="noreferrer">
              <span className="mark" style={{ background: item.color }} aria-hidden="true">
                {item.mark}
              </span>
              <div>
                <strong>{item.name}</strong>
                <span>{item.desc}</span>
              </div>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
