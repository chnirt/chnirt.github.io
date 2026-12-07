import { posts } from '../data/site'

export function Writing() {
  return (
    <section className="row section" id="writing">
      <p className="label">Writing</p>
      <ul className="posts">
        {posts.map((post) => (
          <li key={post.title}>
            <a href={post.href} target="_blank" rel="noreferrer">
              <span className="date">{post.date}</span>
              <span>{post.title}</span>
              <span className="mins">{post.mins}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
