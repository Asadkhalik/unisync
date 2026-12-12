// `npm run dev`: one command to start UniSync locally.
//   1. Starts the Docker stack (Postgres, Redis, storage, LiveKit, Egress, AI) if Docker is available.
//   2. Runs the api and web dev servers side by side.
// Without Docker the web app still runs (style guide, login, portals) and the
// api reports the missing services on /api/health instead of crashing.
import { spawnSync, spawn } from 'node:child_process';
import { existsSync, copyFileSync } from 'node:fs';

if (!existsSync('.env')) {
  copyFileSync('.env.example', '.env');
  console.log('✓ Created .env from .env.example');
}

const docker = spawnSync('docker', ['info'], { stdio: 'ignore', shell: true });
if (docker.status === 0) {
  console.log('▶ Starting infrastructure (docker compose up -d)…');
  const up = spawnSync('docker', ['compose', 'up', '-d'], { stdio: 'inherit', shell: true });
  if (up.status !== 0) console.warn('⚠ docker compose failed; continuing with web + api only.');
} else {
  console.warn(
    '⚠ Docker is not running. Starting web + api only (database, storage and LiveKit unavailable).',
  );
}

const child = spawn(
  'npx',
  [
    'concurrently',
    '--kill-others-on-fail',
    '-n',
    'api,web',
    '-c',
    'blue,cyan',
    '"npm run dev -w api"',
    '"npm run dev -w web"',
  ],
  { stdio: 'inherit', shell: true },
);
child.on('exit', (code) => process.exit(code ?? 0));
