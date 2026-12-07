import { experience } from '../data/site'

export function Experience() {
  return (
    <section className="row section" id="experience">
      <div>
        <p className="label">Experience</p>
        <p className="lede">
          Throughout my career, I&apos;ve worked on various projects, from building scalable systems
          to designing user-friendly interfaces. Here&apos;s a brief overview.
        </p>
      </div>

      <ol className="experience-list">
        {experience.map((item) => (
          <li key={`${item.when}-${item.at}`} className="experience-item">
            <p className="when">{item.when}</p>
            <h3>
              {item.title} at{' '}
              <span className="mark" style={{ background: item.color }} aria-hidden="true">
                {item.mark}
              </span>
              {item.at}
            </h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
