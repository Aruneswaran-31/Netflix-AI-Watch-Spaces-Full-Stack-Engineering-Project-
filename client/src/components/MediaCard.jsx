import { Link } from 'react-router-dom';
import { formatRuntime } from '../lib/format';

/**
 * A single landscape key-art card, the unit every rail is built from.
 * Portrait posters do not exist for the public-domain prints, so the cards use
 * the 16:9 frame sampled from the film itself and put the title on a scrim.
 */
export default function MediaCard({ item, rank, progress, badge, to, onClick, caption }) {
  const title = item.title || item;
  const image = title.backdropUrl || title.posterUrl;
  const body = (
    <>
      <div className="card-art">
        {image ? <img src={image} alt="" loading="lazy" /> : <div className="card-art-fallback" />}
        <div className="card-scrim" />
        {badge && <div className="card-badge">{badge}</div>}
        {progress !== undefined && progress > 0 && (
          <div className="card-progress">
            <span style={{ width: `${Math.min(100, Math.round(progress * 100))}%` }} />
          </div>
        )}
        <div className="card-hover">
          <span className="card-play" aria-hidden="true">
            ▶
          </span>
        </div>
      </div>
      <div className="card-meta">
        <div className="card-title">{title.name}</div>
        <div className="card-sub">
          {[title.year, formatRuntime(title.durationSeconds), (title.genres || [])[0]]
            .filter(Boolean)
            .join(' · ')}
        </div>
        {caption && <div className="card-caption">{caption}</div>}
      </div>
    </>
  );

  const className = `media-card ${rank ? 'media-card-ranked' : ''}`;

  return (
    <div className={className}>
      {rank && <span className="card-rank">{rank}</span>}
      {to ? (
        <Link className="card-link" to={to} aria-label={title.name}>
          {body}
        </Link>
      ) : (
        <button type="button" className="card-link" onClick={onClick} aria-label={title.name}>
          {body}
        </button>
      )}
    </div>
  );
}

/** A horizontally scrolling rail with a heading, Netflix style. */
export function MediaRow({ title, subtitle, action, children, className = '' }) {
  return (
    <section className={`rail-section ${className}`}>
      <div className="rail-head">
        <div>
          <h2>{title}</h2>
          {subtitle && <p className="rail-sub">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="rail-track">{children}</div>
    </section>
  );
}

export function MediaRowSkeleton({ count = 6 }) {
  return (
    <div className="rail-track">
      {Array.from({ length: count }).map((_, index) => (
        <div className="media-card" key={index}>
          <div className="card-art skeleton" />
        </div>
      ))}
    </div>
  );
}
