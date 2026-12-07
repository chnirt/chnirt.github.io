import { testimonials } from '../data/site'

export function Testimonials() {
  return (
    <section className="row section" id="notes">
      <p className="label">Testimonials</p>
      <div className="quotes">
        {testimonials.map((item) => (
          <blockquote key={item.quote} className="quote">
            <p>“{item.quote}”</p>
            <footer>
              <img className="avatar avatar--round" src={item.avatar} alt="" width={36} height={36} />
              <div>
                <strong>{item.who}</strong>
                <span>{item.role}</span>
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
