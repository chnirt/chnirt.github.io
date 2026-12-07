import { EMAIL } from '../data/site'

const items = [
  { href: '#about', label: 'About', icon: 'user' },
  { href: '#work', label: 'Work', icon: 'work' },
  { href: '#experience', label: 'Experience', icon: 'bag' },
  { href: '#contact', label: 'Contact', icon: 'chat' },
  { href: `mailto:${EMAIL}`, label: 'Email', icon: 'plus' },
] as const

function Icon({ name }: { name: (typeof items)[number]['icon'] }) {
  if (name === 'user') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M5.5 19c1.6-3.2 4-4.8 6.5-4.8S17 15.8 18.5 19"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  }
  if (name === 'work') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4 10h16" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    )
  }
  if (name === 'bag') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="7" width="16" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M9 7V6a3 3 0 0 1 6 0v1"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  }
  if (name === 'chat') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 17.5V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5v6A2.5 2.5 0 0 1 16.5 17H9l-4 2.5z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 6v12M6 12h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function Dock() {
  return (
    <nav className="dock" aria-label="Quick navigation">
      {items.map((item) => (
        <a key={item.href} href={item.href} aria-label={item.label} title={item.label}>
          <Icon name={item.icon} />
        </a>
      ))}
    </nav>
  )
}
