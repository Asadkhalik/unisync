import pg from 'pg';
import type { Env } from '../config/env.js';

/** Shared Postgres pool. Queries and migrations arrive in Step 2. */
export function createDbPool(env: Env): pg.Pool {
  const pool = new pg.Pool({
    connectionString: env.DATABASE_URL,
    max: 20,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 3_000,
  });
  // An idle client erroring (e.g. Postgres restarted) must not crash the process.
  pool.on('error', () => {});
  return pool;
}

/** Health probe: also confirms the pgvector extension is installed. */
export async function checkDb(pool: pg.Pool): Promise<string> {
  const { rows } = await pool.query<{ extversion: string }>(
    "SELECT extversion FROM pg_extension WHERE extname = 'vector'",
  );
  if (!rows[0]) throw new Error('pgvector extension missing');
  return `pgvector ${rows[0].extversion}`;
}
