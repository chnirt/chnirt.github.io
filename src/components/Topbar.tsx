import { profile } from '../data/site'
import { useClock } from '../hooks/useClock'

export function Topbar() {
  const clock = useClock()

  return (
    <header className="row topbar">
      <span>EST. {profile.est}</span>
      <div className="topbar__right">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <time dateTime={clock.iso}>{clock.label}</time>
      </div>
    </header>
  )
}
