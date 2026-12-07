import { profile } from '../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 {profile.shortName}</span>
      <span>{profile.location}</span>
    </footer>
  )
}
