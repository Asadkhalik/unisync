# UniSync: build progress

_Last updated: 12 Dec 2026_

## Current step

**Step 1: Project setup and infrastructure.** About 95% done; it is paused before the final review.

Everything builds, lints and passes its tests. The only thing not yet verified is `docker compose up`, because Docker Desktop isn't installed on the dev PC yet.

## Done in Step 1

**Monorepo (npm workspaces)**
- `web/`: React 19, Vite 8, Tailwind v4, shadcn/ui (Radix), Motion, Lucide, React Router 8
- `api/`: Express 5, Socket.IO, TypeScript
- `ai/`: FastAPI
- `exam-client/`: placeholder

**Infrastructure: `docker-compose.yml`**
- Postgres 16 + pgvector on host port **5433**
- Redis on host port **6380**
- RustFS (S3) on 9000/9001
- LiveKit on 7880/7881/7882-udp
- LiveKit Egress, recording into the storage bucket
- The AI service
- `infra/postgres/init.sql` enables `vector`, `pgcrypto` and `citext`

**One-command start**
- `npm run setup` creates `.env` and installs dependencies.
- `npm run dev` starts Docker if it is available, then the api and web.

**Config**
- A single root `.env` (template: `.env.example`) is shared by compose, api and web.
- `api/src/config/env.ts` validates it with zod.

**Tooling**
- ESLint (flat config, `eslint.config.mjs`), Prettier with the Tailwind plugin, and Ruff for Python.
- Tests:

  | Part | Tool | Result |
  |---|---|---|
  | web | Vitest | 18 passing |
  | api | Vitest + Supertest | 11 passing |
  | ai | pytest | 2 passing |

**Design system ("Multani Blue")**
- `web/src/styles/index.css`: light and dark tokens, AA-safe `*-text` shades, radius 6/10/14, floating shadow, type scale 12–32 px, and the breathe / pulse-ring / shimmer keyframes. Reduced motion is respected throughout.
- Fonts: Satoshi is self-hosted in `web/public/fonts/satoshi`; Noto Nastaliq Urdu comes from `@fontsource`.
- `web/src/lib/motion.ts`: durations, easing, springs, variants, shake, swing.
- `web/src/lib/theme.tsx`: light/dark mode, remembered between visits. `?theme=dark|light` sets it from the URL.

**Components**
- `TilePattern` (self-drawing girih lattice) and `Logo`
- `StatusPill`, `LiveIndicator`, `EmptyState`, `CountUp`
- shadcn primitives restyled to the tokens: button, input, switch, sonner, dropdown, tooltip, sheet

**Screens**
- `/login`: the tile pattern draws itself once.
- `/styleguide`: colours, type, shape, buttons, inputs, pills, toasts, skeletons and 12 live motion demos.
- `/student`, `/teacher`, `/admin`: ink sidebar with a spring-animated active highlight, a top bar (theme toggle, notification bell, profile menu), empty dashboards, and placeholders for screens coming in later steps.
- A 404 page.
- Visually checked with headless Edge in light and dark mode, at 1440 px and 360 px.

**API**
- `GET /api/health` checks Postgres+pgvector, Redis, storage buckets, LiveKit and the AI service in parallel.
  - It returns 503 only if a core service is down.
  - If only the AI service is down it reports "degraded" and still returns 200.
- `/api/health/live`, a JSON 404 and a safe error handler.
- Storage buckets are created automatically on startup.
- A Socket.IO gateway stub.

**AI service:** `/health` reports which providers are configured and never returns the key values.

## Half-done / not yet verified

- **`docker-compose.yml`** has never been run, because Docker isn't installed yet. Once Docker Desktop is in, run `npm run dev`, open http://localhost:4000/api/health, and expect all services `ok`. If LiveKit or Egress misbehave on Docker Desktop for Windows, the likely fix is `LIVEKIT_NODE_IP` in `.env`.
- **AI service outside Docker:** on Python 3.14 (Windows), a plain `pip install -r requirements-dev.txt` hung. Installing with `pip install --only-binary=:all: -r requirements-dev.txt` works. The Docker image uses Python 3.12, so this only affects local venvs.
- **Main web bundle** is about 650 kB (≈210 kB gzipped). Route-level code splitting per portal is planned for Step 16.

## Decisions made (agreed with the team)

| Topic | Decision |
|---|---|
| Database | PostgreSQL 16 + pgvector (MongoDB considered; rejected because the data is relational and the SDD specifies Postgres) |
| AI providers (free tiers) | Gemini for the LLM, vision, and `gemini-embedding-001` at **1536** dimensions; Groq Whisper large-v3 for speech-to-text. Each sits behind an interface. Face and personal data are never sent to them. |
| Sign-in domain | `gmail.com` allowed for testing (`ALLOWED_EMAIL_DOMAINS`, configurable); the university domain is set later |
| Low-attendance alert | **75% only**, Admin-configurable. ⚠ The SRS says 80% and needs updating. |
| Portal attendance export | Configurable placeholder format; the portal API hook comes later |
| FYP-1 / FYP-2 | No separate checkpoint between the phases (the split is for documentation only). Still stop after every step. |
| Design | Multani Blue + Satoshi approved; light mode by default, the user's choice is remembered |
| Object storage | **RustFS** locally, because MinIO no longer publishes free Docker images. The code uses the S3 API only, so AWS S3 or MinIO is a config change. _Flagged for team confirmation._ |
| Host ports | Postgres 5433 and Redis 6380, because the dev PC already runs PostgreSQL 17 and Memurai on 5432/6379 |
| Colour contrast | Brand hexes are unchanged. Darker `*-text` shades are used only for small text (e.g. saffron `#D9962B` → `#8A5A0F`) so it passes WCAG AA. Dark-mode buttons use dark text on light cobalt. |
| LiveKit room limits | 100 participants and the 10-minute disconnect grace are **not** in the server config. Step 6 sets them per room from Admin settings. |

## Open questions for the team

1. Is **RustFS** as the local S3 storage OK, or do you prefer AWS S3 or a pinned old MinIO image?
2. The demo emails use `cuisahiwal.edu.pk`. What is the real university email domain?
3. Feedback on the Step 1 review items: style guide, login animation, logo mark (8-point star with a turquoise inlay), portal layouts.
4. Is the GitHub remote set up, and should the repo be private? (The repo was being created when work was paused.)

## Exact next action

1. Install Docker Desktop (WSL2) and run `npm run dev`. Confirm that http://localhost:4000/api/health shows every service `ok` and that `docker compose ps` shows all containers up. Fix any LiveKit or Egress issues.
2. Present the Step 1 summary to the team: how to run it, assumptions, and the animation description for each screen. Ask: _"Do you want to change or update anything in this step before I move to the next one?"_
3. After approval, start **Step 2: database schema**. That means migrations for every entity in SDD Section 6, junction tables, enums, JSONB fields, `vector(1536)` with an HNSW index, a settings table for all thresholds, and seed data.

## How to run (quick)

```bash
npm run setup
npm run dev          # web :5173, api :4000 (+ Docker services if Docker is running)
npm test && npm run lint && npm run typecheck
cd ai && .venv/Scripts/python -m pytest -q
```
