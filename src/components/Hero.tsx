import type { PlayerCard as PlayerCardType, ContactInfo } from '../types/portfolio';
import { Reveal } from './shared';

export function PlayerCard({ card }: { card: PlayerCardType }) {
  return (
    <Reveal className="pcard">
      <div className="pcard-rating">
        <div className="pcard-ovr">{card.overall}</div>
        <div className="pcard-pos">{card.position}</div>
      </div>
      <div className="pcard-num">{card.shirtNumber}</div>

      <div className="pcard-avatar">
        {card.photoSrc ? (
          <img src={card.photoSrc} alt={card.surname} className="pcard-photo" />
        ) : (
          card.initials
        )}
      </div>

      <div className="pcard-name">{card.surname}</div>

      <div className="pcard-attrs">
        {card.attributes.map((a) => (
          <div key={a.code} className="pcard-attr">
            <span>{a.code}</span>
            <b>{a.value}</b>
          </div>
        ))}
      </div>

      <div className="pcard-foot">{card.footnote}</div>
    </Reveal>
  );
}

interface HeroProps {
  firstName: string;
  lastName: string;
  tagline: string;
  bio: string;
  card: PlayerCardType;
  contact: ContactInfo;
}

export function Hero({ firstName, lastName, tagline, bio, card, contact }: HeroProps) {
  return (
    <header className="hero">
      <div className="container hero-grid">
        <PlayerCard card={card} />

        <div>
          <Reveal className="hero-club">
            <span className="badge">{card.shirtNumber}</span>
            <span>Full Stack Developer · 3 Seasons Pro</span>
          </Reveal>

          <Reveal as="h1" className="hero-name">
            {firstName}
            <br />
            <span>{lastName}</span>
          </Reveal>

          <Reveal as="p" className="hero-role">
            {tagline}
          </Reveal>

          <Reveal as="p" className="hero-bio">
            {bio}
          </Reveal>

          <Reveal className="hero-btns">
            <a className="btn btn-primary" href="#matches">
              View Career Highlights
            </a>
            <a className="btn btn-outline" href={contact.cvUrl} download>
              Scout Report (CV)
            </a>
          </Reveal>

          <Reveal className="hero-status">
            <span className="dot" /> Transfer window open — available for signing
          </Reveal>
        </div>
      </div>
    </header>
  );
}
