import { useState } from 'react';
import type { Kit } from '../types/portfolio';
import { KIT_LABELS } from '../hooks/useKit';

interface NavProps {
  kit: Kit;
  onCycleKit: () => void;
}

const LINKS = [
  { href: '#career', label: 'Career' },
  { href: '#attributes', label: 'Attributes' },
  { href: '#matches', label: 'Matches' },
  { href: '#trophies', label: 'Trophies' },
];

const KIT_ORDER: Kit[] = ['home', 'away', 'third'];

export function Nav({ kit, onCycleKit }: NavProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-logo">
          <span className="badge">7</span> Tushar.dev
        </div>

        <button
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          ☰
        </button>

        <div className={`nav-links${open ? ' open' : ''}`}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}

          <button
            className="kit-switch"
            onClick={onCycleKit}
            aria-label="Change kit"
            title="Cycle kits: Home → Away → Third"
          >
            {KIT_ORDER.map((k) => (
              <span key={k} className={`kit-dot ${k}${kit === k ? ' active' : ''}`} />
            ))}
            {KIT_LABELS[kit]}
          </button>

          <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
            Contact Agent
          </a>
        </div>
      </div>
    </nav>
  );
}
