import { profile } from '../data/site'
import { useCopyEmail } from '../hooks/useCopyEmail'

export function Hero() {
  const { hint, copy } = useCopyEmail()

  return (
    <section className="row hero" id="about">
      <div className="identity">
        <div className="avatar-wrap">
          <img className="avatar" src={profile.avatar} alt={profile.name} width={56} height={56} />
          <span className="online" aria-hidden="true" />
        </div>
        <div>
          <h1>
            {profile.name}
            <svg className="verified" viewBox="0 0 24 24" aria-label="Verified">
              <circle cx="12" cy="12" r="10" fill="currentColor" />
              <path
                d="M7.5 12.5l3 3 6-6"
                fill="none"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h1>
          <p className="role">{profile.role}</p>
        </div>
      </div>

      <p className="bio">
        {profile.bioBefore}{' '}
        <a className="chip" href={profile.company.href} target="_blank" rel="noreferrer">
          <span className="chip__mark">{profile.company.mark}</span>
          {profile.company.name}
        </a>{' '}
        based in {profile.location} {profile.flag} where I spend my time shipping web &amp; mobile
        products end-to-end.
      </p>

      <p className="copy-line">
        Press{' '}
        <kbd
          onClick={() => void copy()}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') void copy()
          }}
          role="button"
          tabIndex={0}
        >
          c
        </kbd>{' '}
        to copy my email
      </p>
      {hint ? <p className="copy-toast">{hint}</p> : null}
    </section>
  )
}
