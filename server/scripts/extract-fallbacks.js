'use strict';

/**
 * Extracts a short local fallback clip for every full-length film in the seed.
 *
 * Why this exists: the features stream from archive.org, which several networks
 * block outright. Without a local clip those titles show a dead stage — and the
 * media test rightly refuses to ship that. The clip is cut from a scene the
 * timeline already annotates, so the fallback still lines up with authored
 * trivia and co-pilot answers.
 *
 * Usage: node scripts/extract-fallbacks.js [ffmpegPath]
 * Requires ffmpeg on PATH (or pass its path). Re-runs skip clips that exist.
 */

const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const { TITLES } = require('../src/seed/titles');

const FFMPEG = process.argv[2] || 'ffmpeg';
const OUT_DIR = path.resolve(__dirname, '../public/media/fallbacks');
const CLIP_SECONDS = 20;

fs.mkdirSync(OUT_DIR, { recursive: true });

/** Pick a scene the timeline already describes, roughly a third of the way in. */
function clipStart(title) {
  const events = (title.timeline || []).filter((event) => !event.endTs).sort((a, b) => a.ts - b.ts);
  const target = Math.min(title.durationSeconds * 0.35, 900);
  const nearest = events.reduce(
    (best, event) => (Math.abs(event.ts - target) < Math.abs(best.ts - target) ? event : best),
    events[0] || { ts: 60 }
  );
  const start = Math.max(0, Math.min(nearest.ts - 4, title.durationSeconds - CLIP_SECONDS - 2));
  return { start, scene: nearest.scene || nearest.title || '' };
}

function extract(title) {
  const name = `${title.slug}-20s.mp4`;
  const out = path.join(OUT_DIR, name);
  if (fs.existsSync(out) && fs.statSync(out).size > 50000) {
    return Promise.resolve({ title, name, skipped: true });
  }
  const { start, scene } = clipStart(title);
  const args = [
    '-hide_banner',
    '-loglevel',
    'error',
    '-ss',
    String(Math.round(start)),
    '-i',
    title.videoAssetUrl,
    '-t',
    String(CLIP_SECONDS),
    '-vf',
    'scale=640:-2',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-crf',
    '30',
    '-c:a',
    'aac',
    '-b:a',
    '64k',
    '-movflags',
    '+faststart',
    '-y',
    out,
  ];
  return new Promise((resolve) => {
    const started = Date.now();
    execFile(FFMPEG, args, { timeout: 600000 }, (error) => {
      if (error) {
        if (fs.existsSync(out)) fs.unlinkSync(out);
        resolve({ title, name, error: error.message.split('\n')[0], scene });
      } else {
        resolve({
          title,
          name,
          bytes: fs.statSync(out).size,
          seconds: Math.round((Date.now() - started) / 1000),
          scene,
        });
      }
    });
  });
}

(async () => {
  const films = TITLES.filter((title) => (title.fallbackAssetUrl || '').includes('/fallbacks/'));
  console.log(`Extracting ${films.length} fallback clips into ${OUT_DIR}`);
  const results = [];
  for (const title of films) {
    const result = await extract(title);
    results.push(result);
    if (result.error) {
      console.log(`FAIL ${result.title.name} — ${result.error}`);
    } else {
      console.log(
        `${result.skipped ? 'skip' : 'ok  '} ${result.title.name} — ${result.name}` +
          (result.bytes ? ` ${(result.bytes / 1024).toFixed(0)}KB ${result.seconds}s` : '') +
          (result.scene ? ` · ${result.scene}` : '')
      );
    }
  }
  const failed = results.filter((result) => result.error);
  console.log(`\n${results.length - failed.length}/${results.length} clips ready`);
  process.exitCode = failed.length ? 1 : 0;
})();
