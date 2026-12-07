import { stack } from '../data/site'

export function Stack() {
  return (
    <section className="row section" id="stack">
      <p className="label">Stack</p>
      <ul className="stack-row">
        {stack.map((item) => (
          <li key={item.label} title={item.label}>
            {item.short}
          </li>
        ))}
      </ul>
    </section>
  )
}
