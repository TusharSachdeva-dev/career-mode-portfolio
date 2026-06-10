import type { Match, Trophy, Academy as AcademyType, ContactInfo } from '../types/portfolio';
import { Reveal } from './shared';

export function MatchHistory({ matches }: { matches: Match[] }) {
  return (
    <section id="matches">
      <div className="container">
        <Reveal as="p" className="sec-label">
          Match History
        </Reveal>
        <Reveal as="h2" className="sec-title">
          Career Highlights
        </Reveal>

        <div className="matches-grid">
          {matches.map((m) => (
            <Reveal key={m.title} className={`match${m.featured ? ' motm' : ''}`}>
              {m.featured && <span className="motm-tag">★ Man of the Match</span>}
              <div className="match-head">
                <span className="match-season">{m.competition}</span>
                <span className="match-rating">{m.rating.toFixed(1)}</span>
              </div>
              <h3 className="match-title">{m.title}</h3>
              <p className="match-desc">{m.description}</p>
              <div className="match-stack">
                {m.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
              {m.link && (
                <a className="match-link" href={m.link} target="_blank" rel="noopener noreferrer">
                  Watch Replay →
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrophyCabinet({ trophies }: { trophies: Trophy[] }) {
  return (
    <section id="trophies" className="trophies">
      <div className="container">
        <Reveal as="p" className="sec-label">
          Trophy Cabinet
        </Reveal>
        <Reveal as="h2" className="sec-title">
          Season Records
        </Reveal>

        <div className="trophy-grid">
          {trophies.map((t) => (
            <Reveal key={t.name} className="trophy">
              <div className="trophy-icon" aria-hidden="true">
                {t.icon}
              </div>
              <div className="trophy-val">{t.value}</div>
              <div className="trophy-name">{t.name}</div>
              <div className="trophy-desc">{t.description}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Academy({ academy }: { academy: AcademyType }) {
  return (
    <section id="academy">
      <div className="container">
        <Reveal as="p" className="sec-label">
          The Academy
        </Reveal>
        <Reveal as="h2" className="sec-title">
          Where It Started
        </Reveal>

        <Reveal className="academy-card">
          <div className="academy-badge">{academy.badgeLetter}</div>
          <div>
            <div className="academy-name">{academy.institute}</div>
            <div className="academy-deg">{academy.degree}</div>
          </div>
          <div className="academy-when">{academy.period}</div>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactAgent({ contact }: { contact: ContactInfo }) {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <Reveal as="p" className="sec-label gold-label">
          Transfer Window Open
        </Reveal>
        <Reveal as="h2" className="sec-title">
          Contact The Agent
        </Reveal>
        <Reveal as="p" className="contact-sub">
          Scouting for a club that plays winning football? I'm available for full stack and
          frontend roles. Negotiations open — no release clause required.
        </Reveal>

        <Reveal>
          <a className="contact-email-big" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </Reveal>

        <Reveal className="contact-grid">
          <a className="contact-card" href={`tel:${contact.phone}`}>
            <span className="ico">📞</span> {contact.phoneDisplay}
          </a>
          <a className="contact-card" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            <span className="ico">in</span> LinkedIn
          </a>
          <a className="contact-card" href={contact.github} target="_blank" rel="noopener noreferrer">
            <span className="ico">&lt;/&gt;</span> GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ contact }: { contact: ContactInfo }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>
          Tushar Sachdeva · Full Stack Developer · {contact.location}
        </span>
        <span>
          Preferred Position: Full Stack · Work Rate: <span className="gold">High / High</span>
        </span>
      </div>
    </footer>
  );
}
