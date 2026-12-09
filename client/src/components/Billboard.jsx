import { Link } from 'react-router-dom';
import { formatRuntime } from '../lib/format';

/** Full-bleed featured title, the first thing on Home and Films. */
export default function Billboard({ title, eyebrow = 'Featured film', onPlay }) {
  if (!title) return null;
  const image = title.backdropUrl || title.posterUrl;

  return (
    <section className="billboard" style={{ '--accent': title.accentColor || '#e50914' }}>
      {image && <img className="billboard-art" src={image} alt="" />}
      <div className="billboard-fade" />
      <div className="billboard-body">
        <div className="billboard-eyebrow">
          <span className="billboard-w" aria-hidden="true">
            W
          </span>
          {eyebrow}
        </div>
        <h1 className="billboard-title">{title.name}</h1>
        <div className="billboard-meta">
          <span>{title.year}</span>
          <span>{formatRuntime(title.durationSeconds)}</span>
          <span className="billboard-rating">16+</span>
          <span>{(title.genres || []).slice(0, 3).join(' · ')}</span>
        </div>
        <p className="billboard-synopsis">{title.synopsis}</p>
        <div className="billboard-actions">
          {onPlay ? (
            <button type="button" className="btn-play" onClick={() => onPlay(title)}>
              <span aria-hidden="true">▶</span> Host a watch space
            </button>
          ) : (
            <Link className="btn-play" to={`/browse?title=${title.id}`}>
              <span aria-hidden="true">▶</span> Host a watch space
            </Link>
          )}
          <Link className="btn-info" to={`/browse?title=${title.id}`}>
            <span aria-hidden="true">ⓘ</span> More info
          </Link>
        </div>
        <div className="billboard-note">
          <span className="dot dot-live" /> {title.license}
        </div>
      </div>
    </section>
  );
}
