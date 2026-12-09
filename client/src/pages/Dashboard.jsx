import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { useAuth } from '../lib/auth';
import { relativeTime } from '../lib/format';
import Billboard from '../components/Billboard';
import MediaCard, { MediaRow, MediaRowSkeleton } from '../components/MediaCard';

const ROWS = [
  { title: 'Horror & thrillers', subtitle: 'Things that go bump in the dark', match: ['Horror', 'Thriller', 'Mystery'] },
  { title: 'Film noir', subtitle: 'Rain, cigarettes and bad decisions', match: ['Noir', 'Crime'] },
  { title: 'The silent era', subtitle: 'Restored public-domain prints', match: ['Silent', 'Classic'] },
  { title: 'Sci-fi & fantasy', subtitle: 'Robots, vampires and other futures', match: ['Sci-Fi', 'Fantasy'] },
  { title: 'Open-source animation', subtitle: 'Blender Studio and friends', match: ['Animation', 'Family', 'Comedy'] },
];

/** Preference order for the billboard: the strongest key art first. */
const BILLBOARD_ORDER = [
  'night-of-the-living-dead',
  'metropolis',
  'charade',
  'nosferatu',
  'the-general',
  'his-girl-friday',
  'carnival-of-souls',
  'the-cabinet-of-dr-caligari',
];

export function pickBillboard(titles = []) {
  const long = titles.filter((title) => title.durationSeconds > 1800);
  for (const slug of BILLBOARD_ORDER) {
    const match = long.find((title) => title.slug === slug);
    if (match) return match;
  }
  return long.find((title) => title.featured) || long[0] || titles[0];
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [titles, setTitles] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    Promise.all([api('/dashboard'), api('/titles')])
      .then(([dashboard, catalogue]) => {
        if (cancelled) return;
        setData(dashboard);
        setTitles(catalogue.titles || []);
      })
      .catch((requestError) => {
        if (!cancelled) setError(requestError.message);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const featured = useMemo(() => pickBillboard(titles), [titles]);

  const byGenre = useMemo(() => {
    return ROWS.map((row) => ({
      ...row,
      items: titles.filter((title) => (title.genres || []).some((genre) => row.match.includes(genre))),
    })).filter((row) => row.items.length >= 3);
  }, [titles]);

  const newest = useMemo(
    () => [...titles].filter((title) => title.durationSeconds > 1800).sort((a, b) => b.year - a.year).slice(0, 10),
    [titles]
  );

  const openRoom = (title) => {
    navigate(`/browse?title=${title.id}`);
  };

  if (error) {
    return (
      <div className="page">
        <div className="center-card">
          <div className="icon">!</div>
          <h1>Could not load your dashboard</h1>
          <p>{error}</p>
          <button className="btn btn-ghost" onClick={() => navigate('/browse')}>
            Browse the catalogue
          </button>
        </div>
      </div>
    );
  }

  const loading = !data;
  const firstName = user?.displayName?.split(' ')[0] || 'there';
  const rooms = data ? [...data.activeRooms, ...data.upcomingRooms] : [];

  return (
    <div className="browse-page">
      <Billboard title={featured} eyebrow="Featured on WatchSpaces" onPlay={openRoom} />

      <div className="rails">
        {loading && <MediaRowSkeleton />}

        {!loading && data.recentlyWatched.length > 0 && (
          <MediaRow
            title={`Welcome back, ${firstName}`}
            subtitle="Pick up where your last room left off"
            action={
              <Link className="rail-link" to="/browse">
                Browse all films
              </Link>
            }
          >
            {data.recentlyWatched.map((entry) => (
              <MediaCard
                key={`${entry.title?.id}-${entry.lastWatchedAt}`}
                item={entry.title}
                progress={entry.completionRatio || 0}
                to={entry.watchSpaceId ? `/watch/${entry.watchSpaceId}` : '/browse'}
                caption={`${Math.round((entry.completionRatio || 0) * 100)}% watched · ${relativeTime(
                  entry.lastWatchedAt
                )}`}
                badge={entry.watchSpaceId ? 'REJOIN' : undefined}
              />
            ))}
          </MediaRow>
        )}

        {!loading && rooms.length > 0 && (
          <MediaRow
            title="Your watch spaces"
            subtitle="Live rooms stay in sync to the second"
            action={
              <Link className="rail-link" to="/browse">
                Start another →
              </Link>
            }
          >
            {rooms.map((room) => (
              <MediaCard
                key={room.id}
                item={room.title}
                to={`/watch/${room.id}`}
                badge={room.live ? 'LIVE' : 'SCHEDULED'}
                caption={`${room.name} · ${
                  room.participantCount ?? room.participantIds?.length ?? 1
                } in room`}
              />
            ))}
          </MediaRow>
        )}

        {!loading && data.recommendations.length > 0 && (
          <MediaRow title="Top picks for you" subtitle="Hybrid content + collaborative, with reasons">
            {data.recommendations.map((rec, index) => (
              <MediaCard
                key={rec.titleId}
                item={rec.title}
                rank={index + 1}
                to={`/browse?title=${rec.titleId}`}
                caption={rec.reasons?.[0]}
              />
            ))}
          </MediaRow>
        )}

        {newest.length > 0 && (
          <MediaRow title="New on WatchSpaces" subtitle="Freshly added to the catalogue">
            {newest.map((title, index) => (
              <MediaCard key={title.id} item={title} rank={index + 1} to={`/browse?title=${title.id}`} />
            ))}
          </MediaRow>
        )}

        {byGenre.map((row) => (
          <MediaRow key={row.title} title={row.title} subtitle={row.subtitle}>
            {row.items.slice(0, 12).map((title) => (
              <MediaCard
                key={title.id}
                item={title}
                to={`/browse?title=${title.id}`}
                caption={(title.genres || []).slice(0, 2).join(' · ')}
              />
            ))}
          </MediaRow>
        ))}
      </div>

      <footer className="page-foot">
        <div className="foot-stats">
          <span>{data?.stats.titlesWatched ?? 0} titles watched</span>
          <span>{data?.stats.hoursWatched ?? 0}h in rooms</span>
          <span>{data?.stats.aiQuestionsAsked ?? 0} co-pilot questions</span>
          <span>{data?.stats.sessionsHosted ?? 0} spaces hosted</span>
        </div>
        <p>
          Every film here is public domain or openly licensed. Scenes, trivia and character notes
          are authored per title, which is what the co-pilot answers from.
        </p>
      </footer>
    </div>
  );
}
