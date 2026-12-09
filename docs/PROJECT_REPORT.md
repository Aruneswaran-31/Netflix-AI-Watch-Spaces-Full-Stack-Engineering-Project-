# WatchSpaces — Project Report (current build)

**AI-orchestrated social watch parties.** A full-stack MERN implementation of the Netflix
*AI-Driven Hyper-Personalized Interactive Content & Social Watch Spaces* brief: synchronized
playback, a retrieval-grounded scene co-pilot, live scene trivia, group votes on pre-approved
narrative/localization variations, and a hybrid recommender — over a catalogue of 26 titles
(16 complete public-domain features, 22.2 hours of film).

Repository: <https://github.com/Aruneswaran-31/Netflix-AI-Watch-Spaces-Full-Stack-Engineering-Project->

---

## What I've Built

### Backend infrastructure

- **Node.js 20 + Express 4** API (default port **4000**, configurable via `PORT`; the recorded
  demo run used 4300/5190 because 4000 was occupied) with JWT access tokens + rotating refresh
  tokens, bcrypt hashing, and RBAC (`viewer` / `host` / `admin`).
- **MongoDB via Mongoose**, 9 collections: `User`, `Title`, `WatchSpace`, `Vote`, `ChatMessage`,
  `Interaction`, `SessionEvent`, `RefreshToken`, `RecommendationRun`.
- **Embedded MongoDB fallback** (`mongodb-memory-server` writing to `server/.mongo/`) so
  `npm install && npm run dev` works with no database install; set `MONGODB_URI` for a real
  deployment.
- **42 REST endpoints** and **13 socket events** (12 client → server, plus `connect`), Zod
  validation on every body, rate limiting, Helmet, structured JSON logging, `/healthz` and
  `/readyz` probes, and a loud `port_in_use` failure instead of a silently broken SPA.
- **Seed data**: 9 demo users (1 admin, 1 host, 7 viewers), 58 interactions, 26 titles with
  authored timelines, plus a pre-made room with invite code `NX-DEMO`. Titles are reconciled on
  every boot and re-seeded on `npm run seed`.

### Catalogue and media

| | Count | Detail |
| --- | --- | --- |
| Feature films | 16 | Public-domain prints, 45–119 min, **22.2 h** of runtime |
| Shorts | 10 | 7 Blender open movies + 3 authored 10 s excerpts |
| Authored timeline events | **329** | 79 trivia · 59 character · 27 glossary · 20 variation points |
| Genres | 22 | Horror, Noir, Silent, Sci-Fi, Crime, Comedy, Drama, Cult, Animation… |
| Local posters / backdrops | 26 / 16 | Frame-grabbed from the prints and committed, served by the API |
| Local fallback clips | 23 | 16 feature cuts (20 s from an annotated scene) + 7 Blender samples |

Feature catalogue: *Night of the Living Dead, Nosferatu, Metropolis, The General, Sherlock Jr.,
His Girl Friday, Charade, Detour, D.O.A., Scarlet Street, House on Haunted Hill, Carnival of
Souls, The Little Shop of Horrors, The Last Man on Earth, Plan 9 from Outer Space, The Cabinet
of Dr. Caligari*. Every one carries its own timeline, so the co-pilot, trivia and votes work on
it — a bigger catalogue is not just more tiles.

Media strategy: features stream from the Internet Archive; every feature also has a locally
committed 20-second clip cut from a scene the timeline already annotates, so a blocked network
degrades to a real picture with working trivia instead of a dead stage.

### Watch Spaces features

- Room creation (public/private, invite codes, participant caps), join/leave, presence, typing
  indicators, emoji reactions.
- **Server-authoritative playback clock** — revisioned snapshots, so late joiners land on the
  right position; drift policy: silent < 250 ms, rate-nudge to 1.2 s, hard seek beyond.
- **Host-drop grace + deterministic failover** — room pauses, banner shows, hosting passes to the
  longest-present participant and broadcasts `room.host.changed`.
- Chat persisted to Mongo and broadcast; invites; room lock; mute/remove/host-transfer moderation.
- **Variation voting** — host opens a vote on an authored point, live tally + countdown, winning
  pre-approved caption applied to the stage on both screens.
- **Host session report** — peak participants, chat count, AI questions, trivia fired, duration,
  and reconciled flags cross-checked against the event log.
- Admin studio: timeline CRUD per title, approve/publish, catalogue and platform metrics.

### RAG AI co-pilot (core differentiator)

- Retrieval-grounded, not general-purpose: hybrid TF-IDF scoring over the authored timeline within
  a playhead window (5 min back / 30 s forward), intent boosts for trivia, character, glossary,
  variation and "why" questions.
- Grounding floor + coverage test: an answer is only produced if the best retrieved entry matches
  enough of the question; otherwise it declines ("that isn't in the scene playing") and
  injection-style questions are refused.
- Citations are mandatory and validated — only event ids that exist **and have already played**
  are returned.
- Scene-locked trivia fires automatically as the clock crosses its timestamp.
- Variation questions return only pre-approved authored options — nothing generated at watch time.
- Optional OpenAI-compatible provider (Z.ai GLM / OpenAI) may rephrase retrieved evidence; local
  grounded answers cost ~15–40 ms, and the provider can never bypass the retrieval gate.

### Recommender

- Hybrid blend: content **0.6** / collaborative **0.35** / popularity **0.05**, with
  human-readable reasons, cold-start handling, and a cached model invalidated on retrain.
- Offline leave-one-out evaluation surfaced in the admin panel and via `npm run eval:recs`.

### Frontend (React 18 + Vite + custom CSS design system)

- **Netflix-style shell**: fixed sidebar, billboard hero with backdrop, key art and inline
  actions, horizontally scrolling rails (Top picks, New on WatchSpaces, genre rows), hover-lift
  cards with progress bars, rank numbers, LIVE/SCHEDULED badges.
- **Browse**: live search, genre filter chips, genre rails, and a host sheet that opens from any
  poster with the film's backdrop, synopsis, runtime and timeline-beat count.
- **Room**: video stage with sync badge + drift readout, chat, co-pilot panel with citations,
  variation panel, people list, host controls, session report.
- **Admin workspace**: timeline editor, catalogue metrics, recommendation quality.
- Auth pages with one-click demo logins per role; dark cinema theme with a per-title accent
  colour; responsive two-column room layout.

---

## Verified flows

- ✅ `npm test` — 62 tests across 8 suites, real Express + real MongoDB + two real Socket.io
  clients (see [TEST_REPORT.md](TEST_REPORT.md) for the current run).
- ✅ Login/refresh/logout for all three roles, role-aware navigation.
- ✅ Host play/seek propagated to a second signed-in viewer at ≈200 ms drift; viewer controls
  disabled and the server rejects their intents.
- ✅ Co-pilot answers with correct citations; off-timeline and injection questions declined.
- ✅ Scene trivia fired automatically at its timestamp.
- ✅ Variation vote opened, tallied, and the winning caption applied on both screens.
- ✅ Host tab closed → room paused → host promoted automatically.
- ✅ Non-member blocked from an invite-only room; ended room rejects joins.
- ✅ `vite build` succeeds; admin-only title editing returns 403 for others.
- ✅ `npm run --workspace server check:media` probes every title's primary and fallback source.
- ✅ Every seeded title serves a committed poster, every feature a committed backdrop, and every
  remotely streamed title a committed fallback clip — posters and fallbacks are enforced as a
  test, not by eye.

---

## Challenges faced

**Catalogue depth without a licence problem.** Netflix titles cannot be shipped, so the catalogue
was grown with public-domain features (*Night of the Living Dead*, *Metropolis*, *Nosferatu*,
*Charade*, *Detour*…) verified against archive.org for real runtime before being added, and each
one needed its own authored timeline — 329 events in total. Without a timeline a new title would
be a tile that the co-pilot knows nothing about, so the work was data authoring, not a bigger grid.

**Poster art that depended on a third party.** Cards first rendered blank tiles with title
initials. Frames are now grabbed from the prints themselves, committed, and served from the API
origin; the media test asserts every poster exists and returns `image/jpeg`.

**"The video doesn't play" had three different causes.** A blocked archive.org request, a stream
that returns metadata and a first frame and then stalls, and an SPA pointed at a port where a
different process answers. All three produced the same dead stage. Fixed with a stall watchdog
(12 s of a starved buffer switches sources), a local fallback clip per title, and a loud
`port_in_use` error instead of a silent mismatch.

**Fallback clips for 16 features.** Cutting them needed ffmpeg, which wasn't installed and then
lost its binary mid-run; the fix was `ffmpeg-static`-style download into a temp toolchain and a
repeatable script (`server/scripts/extract-fallbacks.js`) that seeks to a scene the timeline
already annotates and encodes 20 s at 640 px/~0.5 MB. Clips are idempotent and skip when present.

**Synchronisation correctness.** Broadcasting "play at X" breaks for late joiners and on
reconnect. Authority moved to the server: a pure state machine produces
`position = base + (now − baseAt)`, and clients reconcile via revision monotonicity. That also
made drift testable as a pure function rather than by eyeballing two browsers.

**Grounding failures the tests caught.** (1) A timeless glossary entry could score without
matching any question term, so unrelated definitions were cited — fixed by requiring content-word
coverage; (2) character answers echoed the name back ("Sintel is Sintel") — fixed in the engine
and regression-tested.

**Analytics that didn't reconcile.** The host report showed peak concurrency of 1 with two people
in the room because joins were never written to the event log. Fixed at the source
(`participant_joined` recorded on join, REST and socket), not by loosening the reconciliation
check.

**Environment friction.** The project folder sits inside an unrelated home-directory git checkout
whose remote points at another project, so a dedicated repository was created in the app folder
and only this app pushed. On Windows, orphaned Node listeners held ports and had to be killed as
a process tree; the demo moved to 4300/5190 to avoid collisions.

---

## Key files and links

- `README.md` — setup, feature map, honest limitations
- `docs/ARCHITECTURE.md` — system shape, data model, room lifecycle, AI pipeline
- `docs/API.md` — every REST route and socket event
- `docs/TEST_REPORT.md` — verification matrix and measurements
- `docs/evidence/` — jest, load-test, recommender-eval logs and screenshots
- `docs/PROJECT_BRIEF.txt` — the source document
- Core code: `server/src/services/aiEngine.js` · `roomRuntime.js` ·
  `playbackStateMachine.js` · `timelineService.js` · `recommendationService.js` ·
  `client/src/pages/Room.jsx` · `client/src/pages/Browse.jsx`
- Catalogue: `server/src/seed/titles.js`, `features1.js`, `features2.js`

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@watchspaces.dev` | `Admin123!` |
| Host | `host@watchspaces.dev` | `Host123!` |
| Viewer | `viewer@watchspaces.dev` | `Viewer123!` |

Seven more seeded viewers (`maya@`, `dev@`, `priya@`, `jonas@`, `leah@`, `marco@` and one more at
`watchspaces.dev`) provide the recommender's collaborative signal.

## Measurements

| Run | Result |
| --- | --- |
| Jest suite | 62 tests, 8 suites — see [TEST_REPORT.md](TEST_REPORT.md) for the recorded run |
| Catalogue | 26 titles · 16 features · 22.2 h of feature runtime · 329 authored events |
| Dashboard load, 120 req @ concurrency 12 | see [docs/evidence/loadtest.log](evidence/loadtest.log) |
| Recommender leave-one-out | see [docs/evidence/recommender-eval.log](evidence/recommender-eval.log) |
| Local grounded answer | ~15–40 ms per answer |

Stated limits: single-process room state, open-licensed media instead of DRM, and a small
recommender catalogue.
