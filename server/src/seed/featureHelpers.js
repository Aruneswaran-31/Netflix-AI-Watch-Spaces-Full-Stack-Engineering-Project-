'use strict';

/**
 * Authoring helpers for the public-domain feature catalogue.
 *
 * Every feature ships a timeline because the co-pilot answers only from what is
 * on the authored timeline for the scene that has already played. Scene markers
 * are approximate (the PRD allows that) and were placed against frames sampled
 * from the actual prints.
 */

const MEDIA = '/api/v1/media';

function beat(ts, title, text, tags, scene = '') {
  return { ts, type: 'beat', title, text, scene, tags };
}

function trivia(ts, text, tags, { priority = 'normal', title = '' } = {}) {
  return { ts, type: 'trivia', title, text, tags, priority };
}

function character(ts, name, text, tags, { endTs, priority = 'high' } = {}) {
  return { ts, endTs, type: 'character', character: name, text, tags, priority };
}

function glossary(ts, term, definition, tags) {
  return { ts, type: 'glossary', term, definition, text: `Glossary entry: ${term}.`, tags };
}

/**
 * A pre-approved variation point. Both options are authored here; nothing is
 * generated while the room is running, so a vote can only select text that
 * already exists.
 */
function variation(ts, title, tags, options, { kind = 'narrative', defaultOptionId = 'a' } = {}) {
  return {
    ts,
    type: 'variation_point',
    variationKind: kind,
    title,
    text: 'The host can put one of these authored lines on the stage.',
    tags,
    defaultOptionId,
    options: options.map((option) => ({
      id: option.id,
      label: option.label,
      description: option.description || '',
      subtitle: { locale: option.locale || 'en', text: option.text },
    })),
  };
}

/** Standard shape for a feature entry, so the data files stay readable. */
function film({ slug, name, year, synopsis, durationSeconds, genres, stream, accent, license, featured, timeline }) {
  return {
    slug,
    name,
    year,
    synopsis,
    durationSeconds,
    genres,
    videoAssetUrl: stream,
    // Cut from an annotated scene by scripts/extract-fallbacks.js: archive.org is
    // blocked on some networks, and the player falls back to this clip instead of
    // mounting an empty stage.
    fallbackAssetUrl: `${MEDIA}/fallbacks/${slug}-20s.mp4`,
    posterUrl: `${MEDIA}/posters/${slug}.jpg`,
    backdropUrl: `${MEDIA}/backdrops/${slug}.jpg`,
    accentColor: accent,
    license,
    featured: Boolean(featured),
    timeline,
  };
}

module.exports = { MEDIA, beat, trivia, character, glossary, variation, film };
