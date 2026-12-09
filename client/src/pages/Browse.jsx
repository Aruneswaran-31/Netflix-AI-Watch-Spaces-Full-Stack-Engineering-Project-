import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';
import { useAuth } from '../lib/auth';
import Billboard from '../components/Billboard';
import MediaCard, { MediaRow } from '../components/MediaCard';
import { pickBillboard } from './Dashboard';
import { useToast } from '../components/Toast';

const EMPTY_FORM = {
  name: '',
  visibility: 'invite',
  maxParticipants: 25,
  aiVerbosity: 'normal',
  votingEnabled: true,
  subtitlesEnabled: true,
};

const GENRE_LABELS = {
  Horror: 'Horror',
  Thriller: 'Thrillers',
  Mystery: 'Mysteries',
  Noir: 'Film noir',
  Crime: 'Crime',
  Silent: 'Silent classics',
  Classic: 'Classics',
  'Sci-Fi': 'Science fiction',
  Fantasy: 'Fantasy',
  Comedy: 'Comedies',
  Drama: 'Dramas',
  Family: 'Family',
  Animation: 'Animation',
  Action: 'Action',
  Romance: 'Romance',
  Cult: 'Cult',
  Short: 'Shorts',
  Documentary: 'Documentaries',
};

export default function Browse() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [titles, setTitles] = useState(null);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState(searchParams.get('genre') || 'All');
  const [code, setCode] = useState('');
  const [joinBusy, setJoinBusy] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [createBusy, setCreateBusy] = useState(false);

  const canHost = user?.role === 'host' || user?.role === 'admin';

  useEffect(() => {
    api('/titles')
      .then((data) => setTitles(data.titles))
      .catch((requestError) => setError(requestError.message));
  }, []);

  const openCreate = (title) => {
    setSelected(title);
    setForm({ ...EMPTY_FORM, name: `${title.name} watch party` });
  };

  // Deep links from the billboard and dashboard rails open the host sheet.
  useEffect(() => {
    const requested = searchParams.get('title');
    if (!requested || !titles) return;
    const match = titles.find((title) => title.id === requested || title.slug === requested);
    if (match) openCreate(match);
    const next = new URLSearchParams(searchParams);
    next.delete('title');
    setSearchParams(next, { replace: true });
  }, [titles, searchParams, setSearchParams]);

  const genres = useMemo(() => {
    const counts = new Map();
    for (const title of titles || []) {
      for (const item of title.genres || []) counts.set(item, (counts.get(item) || 0) + 1);
    }
    return ['All', ...[...counts.entries()].filter(([, n]) => n >= 2).map(([g]) => g).sort()];
  }, [titles]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return (titles || []).filter((title) => {
      const matchesGenre = genre === 'All' || (title.genres || []).includes(genre);
      const matchesTerm =
        !term ||
        title.name.toLowerCase().includes(term) ||
        (title.synopsis || '').toLowerCase().includes(term);
      return matchesGenre && matchesTerm;
    });
  }, [titles, query, genre]);

  const rows = useMemo(() => {
    const source = genre === 'All' ? titles || [] : filtered;
    const order = genres.filter((item) => item !== 'All' && item !== genre);
    const built = [];
    for (const item of order) {
      const items = source.filter((title) => (title.genres || []).includes(item));
      if (items.length >= 3) built.push({ key: item, label: GENRE_LABELS[item] || item, items });
    }
    return built;
  }, [titles, filtered, genre, genres]);

  const featured = useMemo(() => pickBillboard(filtered), [filtered]);

  const createRoom = async (event) => {
    event.preventDefault();
    if (!selected) return;
    setCreateBusy(true);
    try {
      const data = await api('/watch-spaces', {
        method: 'POST',
        body: {
          titleId: selected.id,
          name: form.name.trim() || undefined,
          visibility: form.visibility,
          maxParticipants: Number(form.maxParticipants),
          aiVerbosity: form.aiVerbosity,
          votingEnabled: form.votingEnabled,
          subtitlesEnabled: form.subtitlesEnabled,
        },
      });
      toast(`Room created — invite code ${data.inviteCode}`, 'success');
      navigate(`/watch/${data.watchSpaceId}`);
    } catch (requestError) {
      toast(requestError.message, 'error');
    } finally {
      setCreateBusy(false);
    }
  };

  const joinByCode = async (event) => {
    event.preventDefault();
    const inviteCode = code.trim().toUpperCase();
    if (!inviteCode) return;
    setJoinBusy(true);
    try {
      const found = await api(`/watch-spaces/by-code/${encodeURIComponent(inviteCode)}`);
      await api(`/watch-spaces/${found.watchSpace.id}/join`, { method: 'POST' });
      navigate(`/watch/${found.watchSpace.id}`);
    } catch (requestError) {
      toast(requestError.message, 'error');
    } finally {
      setJoinBusy(false);
    }
  };

  const isFiltering = query.trim() !== '' || genre !== 'All';

  return (
    <div className="browse-page">
      {!isFiltering && <Billboard title={featured} eyebrow="Featured film" onPlay={openCreate} />}

      <div className="filter-bar">
        <div className="filter-inner">
          <div className="search-field">
            <span aria-hidden="true">⌕</span>
            <input
              placeholder="Search films, genres, decades…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search films"
            />
          </div>
          <div className="genre-chips" role="tablist" aria-label="Genres">
            {genres.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={genre === item}
                className={`chip-filter ${genre === item ? 'active' : ''}`}
                onClick={() => setGenre(item)}
              >
                {item === 'All' ? 'All films' : GENRE_LABELS[item] || item}
              </button>
            ))}
          </div>
          <form className="invite-form" onSubmit={joinByCode}>
            <input
              aria-label="Invite code"
              placeholder="NX-XXXX"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              maxLength={12}
            />
            <button className="btn btn-ghost btn-sm" type="submit" disabled={joinBusy || !code.trim()}>
              {joinBusy ? 'Joining…' : 'Join'}
            </button>
          </form>
        </div>
      </div>

      {!canHost && (
        <div className="browse-notice">
          You are signed in as a <strong>viewer</strong>. You can join any public room or use an
          invite code — switch to the host demo account to open one of your own.
        </div>
      )}

      {error && <div className="form-error">{error}</div>}

      {!titles ? (
        <div className="page-loading">
          <div className="spinner" />
          <span>Loading the catalogue…</span>
        </div>
      ) : isFiltering ? (
        <div className="rails">
          <MediaRow
            title={genre === 'All' ? `Results for “${query.trim()}”` : GENRE_LABELS[genre] || genre}
            subtitle={`${filtered.length} ${filtered.length === 1 ? 'film' : 'films'}`}
          >
            {filtered.map((title) => (
              <MediaCard
                key={title.id}
                item={title}
                onClick={() => openCreate(title)}
                caption={title.synopsis?.slice(0, 90)}
              />
            ))}
            {!filtered.length && <div className="empty">No films match that yet.</div>}
          </MediaRow>
        </div>
      ) : (
        <div className="rails">
          {rows.map((row) => (
            <MediaRow key={row.key} title={row.label} subtitle={`${row.items.length} films`}>
              {row.items.map((title) => (
                <MediaCard
                  key={title.id}
                  item={title}
                  onClick={() => openCreate(title)}
                  caption={(title.genres || []).slice(0, 2).join(' · ')}
                />
              ))}
            </MediaRow>
          ))}
        </div>
      )}

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div className="modal modal-wide" role="dialog" aria-modal="true" aria-labelledby="create-title">
            <div className="modal-hero">
              {(selected.backdropUrl || selected.posterUrl) && (
                <img src={selected.backdropUrl || selected.posterUrl} alt="" />
              )}
              <div className="modal-hero-fade" />
              <button className="modal-close" type="button" onClick={() => setSelected(null)}>
                ✕
              </button>
              <div className="modal-hero-body">
                <h2 id="create-title">{canHost ? 'Host a watch space' : selected.name}</h2>
                <div className="billboard-meta">
                  <span>{selected.year}</span>
                  <span>{Math.round(selected.durationSeconds / 60)} min</span>
                  <span>{selected.timelineCount} timeline beats</span>
                </div>
                <p className="modal-synopsis">{selected.synopsis}</p>
              </div>
            </div>

            <form onSubmit={createRoom}>
              <div className="modal-body">
                {!canHost ? (
                  <div className="notice">
                    Only host or admin accounts can open a Watch Space. Use the invite code field
                    above to join one.
                  </div>
                ) : (
                  <>
                    <div className="field">
                      <label htmlFor="room-name">Room name</label>
                      <input
                        id="room-name"
                        value={form.name}
                        onChange={(event) => setForm({ ...form, name: event.target.value })}
                        maxLength={120}
                        required
                      />
                    </div>

                    <div className="row" style={{ gap: 12 }}>
                      <div className="field" style={{ flex: 1 }}>
                        <label htmlFor="visibility">Visibility</label>
                        <select
                          id="visibility"
                          value={form.visibility}
                          onChange={(event) => setForm({ ...form, visibility: event.target.value })}
                        >
                          <option value="invite">Invite only</option>
                          <option value="public">Public</option>
                        </select>
                      </div>
                      <div className="field" style={{ flex: 1 }}>
                        <label htmlFor="max">Max participants</label>
                        <input
                          id="max"
                          type="number"
                          min={2}
                          max={50}
                          value={form.maxParticipants}
                          onChange={(event) =>
                            setForm({ ...form, maxParticipants: event.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="verbosity">Co-pilot verbosity</label>
                      <select
                        id="verbosity"
                        value={form.aiVerbosity}
                        onChange={(event) => setForm({ ...form, aiVerbosity: event.target.value })}
                      >
                        <option value="minimal">Minimal — high-priority trivia only</option>
                        <option value="normal">Normal — all authored trivia</option>
                        <option value="chatty">Chatty — trivia + character cues</option>
                      </select>
                    </div>

                    <label className="row checkbox-row">
                      <input
                        type="checkbox"
                        checked={form.votingEnabled}
                        onChange={(event) =>
                          setForm({ ...form, votingEnabled: event.target.checked })
                        }
                      />
                      Group variation voting
                    </label>
                  </>
                )}
              </div>

              <div className="modal-foot">
                <button className="btn btn-ghost" type="button" onClick={() => setSelected(null)}>
                  Close
                </button>
                {canHost && (
                  <button className="btn btn-primary" type="submit" disabled={createBusy}>
                    {createBusy ? 'Creating…' : 'Create & enter room'}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
