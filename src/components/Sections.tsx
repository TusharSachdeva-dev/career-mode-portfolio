import { useEffect, useRef } from 'react';
import type { QuickStat, Season, AttributeGroup } from '../types/portfolio';
import { useCountUp } from '../hooks/useCountUp';
import { Reveal, Highlighted } from './shared';

function StatCell({ stat }: { stat: QuickStat }) {
  const { ref, value } = useCountUp(stat.target);
  return (
    <Reveal className="stat">
      <div className={`stat-val${stat.gold ? ' gold' : ''}`}>
        <span ref={ref}>{value}</span>
        {stat.suffix ?? ''}
      </div>
      <div className="stat-label">{stat.label}</div>
    </Reveal>
  );
}

export function StatsStrip({ stats }: { stats: QuickStat[] }) {
  return (
    <div className="stats-strip">
      <div className="stats-grid">
        {stats.map((s) => (
          <StatCell key={s.label} stat={s} />
        ))}
      </div>
    </div>
  );
}

export function CareerTimeline({ seasons }: { seasons: Season[] }) {
  return (
    <section id="career">
      <div className="container">
        <Reveal as="p" className="sec-label">
          Club History
        </Reveal>
        <Reveal as="h2" className="sec-title">
          Career Timeline
        </Reveal>

        {seasons.map((season) => (
          <Reveal key={season.club} className="season">
            <div className="season-when">{season.period}</div>
            <div>
              <h3 className="season-club">{season.club}</h3>
              <p className="season-role">{season.role}</p>

              {season.campaigns.map((c) => (
                <div key={c.name} className="campaign">
                  <div className="campaign-name">
                    {c.name} {c.subtitle && <small>{c.subtitle}</small>}
                  </div>
                  <p>
                    <Highlighted text={c.description} />
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AttrBar({ name, value }: { name: string; value: number }) {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = fillRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLDivElement).style.width = `${value}%`;
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <div className="attr-row">
      <span className="attr-name">{name}</span>
      <div className="attr-track">
        <div ref={fillRef} className="attr-fill" />
      </div>
      <span className="attr-num">{value}</span>
    </div>
  );
}

export function AttributeBars({ groups }: { groups: AttributeGroup[] }) {
  return (
    <section id="attributes" className="attrs-section">
      <div className="container">
        <Reveal as="p" className="sec-label">
          Player Attributes
        </Reveal>
        <Reveal as="h2" className="sec-title">
          Technical Ability
        </Reveal>

        <div className="attrs-grid">
          {groups.map((g) => (
            <Reveal key={g.title} className="attr-group">
              <h3>{g.title}</h3>
              {g.attributes.map((a) => (
                <AttrBar key={a.name} name={a.name} value={a.value} />
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
