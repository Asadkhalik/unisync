# UniSync

AI-powered virtual campus platform: live classes with automatic recording, attendance and lecture notes, plus secure proctored quizzes.
Final Year Project, BS Software Engineering, COMSATS University Islamabad, Sahiwal Campus.

## Repository layout

| Folder | What it is | Stack |
|---|---|---|
| `web/` | Web app for students, teachers and admins | React + TypeScript, Vite, Tailwind v4, shadcn/ui (Radix), Motion, Lucide |
| `api/` | API Gateway, modular services, Socket.IO realtime gateway | Node.js (Express 5) + TypeScript |
| `ai/` | Stateless AI services | Python, FastAPI |
| `exam-client/` | Lockdown exam client (Step 11) | Electron |
| `infra/` | Container config (Postgres init) | Docker |

## Prerequisites

- **Node.js 22+** (developed on 24) and npm
- **Docker Desktop** (WSL2 backend on Windows): runs Postgres 16 + pgvector, Redis, object storage, LiveKit, Egress and the AI service
- Python 3.11+ only if you want to run the AI tests outside Docker

## First run

```bash
npm run setup     # creates .env from .env.example and installs dependencies
npm run dev       # starts Docker services, then the api (:4000) and web (:5173)
```

Open:

| URL | What |
|---|---|
| http://localhost:5173/login | Sign-in page |
| http://localhost:5173/styleguide | Design system for review |
| http://localhost:5173/student · /teacher · /admin | The three portals |
| http://localhost:4000/api/health | Status of every backing service |
| http://localhost:8000/health | AI service |
| http://localhost:9001 | Object storage console (login = `S3_ACCESS_KEY` / `S3_SECRET_KEY`) |

Without Docker, `npm run dev` still starts the web app and the API; `/api/health` then lists which services are missing.

## Ports

| Service | Host port | Note |
|---|---|---|
| web | 5173 | Vite dev server |
| api | 4000 | REST + Socket.IO |
| ai | 8000 | FastAPI |
| postgres | **5433** | Not 5432, so it never clashes with a locally installed PostgreSQL |
| redis | **6380** | Not 6379, so it never clashes with a local Redis / Memurai |
| storage | 9000 / 9001 | S3 API / console |
| livekit | 7880, 7881/tcp, 7882/udp | Signalling, ICE-TCP fallback, media |

## Common commands

```bash
npm test              # api + web unit tests
npm run test:ai       # AI service tests (inside Docker)
npm run lint          # ESLint (web + api)
npm run typecheck     # TypeScript (web + api)
npm run format        # Prettier
npm run infra:up      # only the Docker services
npm run infra:down    # stop them (data volumes are kept)
npm run infra:logs    # follow Docker logs
```

AI service outside Docker:

```bash
cd ai
python -m venv .venv
.venv\Scripts\activate          # macOS/Linux: source .venv/bin/activate
pip install -r requirements-dev.txt
pytest -q && ruff check .
```

## Configuration

Everything comes from the root `.env` (copied from `.env.example`). It is shared by docker compose, the api and the web app (`VITE_` variables only reach the browser). `.env` is git-ignored: never commit real keys.

Business thresholds (75% attendance, 10-minute late, 48-hour edit lock, strike limit, similarity cut-offs, …) are **not** environment variables. From Step 2 they live in the database so the Admin can change them.

## Notes and decisions

- **Object storage:** MinIO stopped publishing free Docker images in 2025, so local development uses **RustFS**, an S3-compatible, Apache-2.0 server. The api speaks only the S3 API; switch to AWS S3 or MinIO by changing the `S3_*` variables.
- **AI providers (free tiers):** Google Gemini (LLM, vision and `gemini-embedding-001` at 1536 dimensions) and Groq Whisper large-v3 (speech-to-text, Urdu–English). Each sits behind an interface so it can be replaced. Face data and student personal data are never sent to them.
- **Sign-in during development:** `ALLOWED_EMAIL_DOMAINS=gmail.com` for testing; set the university domain before the pilot.
- **Fonts:** Satoshi (Fontshare, ITF Free Font License), self-hosted in `web/public/fonts`; Noto Nastaliq Urdu (SIL OFL) via `@fontsource`.
