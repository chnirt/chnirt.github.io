import { projects } from '../data/site'

export function Work() {
  return (
    <section className="work" id="work">
      <div className="work__head">
        <p className="label">Work</p>
        <p className="lede">Below are some select projects, full walkthroughs on request</p>
      </div>

      <div className="work__stage">
        <div className="work__stack">
          {projects.map((project, index) => (
            <a
              key={project.name}
              className={`work__card work__card--${index}`}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} — ${project.subtitle}`}
            >
              <img src={project.image} alt="" width={720} height={600} loading="lazy" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
