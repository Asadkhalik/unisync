import { z } from 'zod';

/**
 * Typed, validated configuration. The process refuses to start with a clear
 * message if a required variable is missing or malformed.
 *
 * Business thresholds (75% attendance, 10-min late, 48-h edit lock, …) do NOT
 * live here: they go in the database (Step 2) so the Admin can edit them.
 */
const csv = z
  .string()
  .default('')
  .transform((s) =>
    s
      .split(',')
      .map((x) => x.trim().toLowerCase())
      .filter(Boolean),
  );

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  API_PORT: z.coerce.number().int().positive().default(4000),
  APP_URL: z.url().default('http://localhost:5173'),

  DATABASE_URL: z
    .string()
    .min(1)
    .default('postgresql://unisync:unisync_dev_pw@localhost:5433/unisync'),
  REDIS_URL: z.string().min(1).default('redis://localhost:6380'),

  S3_ENDPOINT: z.url().default('http://localhost:9000'),
  S3_REGION: z.string().default('us-east-1'),
  S3_ACCESS_KEY: z.string().default(''),
  S3_SECRET_KEY: z.string().default(''),
  S3_FORCE_PATH_STYLE: z
    .enum(['true', 'false'])
    .default('true')
    .transform((v) => v === 'true'),
  S3_BUCKET_RECORDINGS: z.string().default('unisync-recordings'),
  S3_BUCKET_SLIDES: z.string().default('unisync-slides'),
  S3_BUCKET_SNAPSHOTS: z.string().default('unisync-snapshots'),
  S3_BUCKET_FILES: z.string().default('unisync-files'),
  S3_BUCKET_FACES: z.string().default('unisync-faces'),
  SIGNED_URL_TTL_SEC: z.coerce.number().int().positive().default(3600),

  LIVEKIT_URL: z.string().default('ws://localhost:7880'),
  LIVEKIT_API_KEY: z.string().default(''),
  LIVEKIT_API_SECRET: z.string().default(''),

  ALLOWED_EMAIL_DOMAINS: csv,
  JWT_SECRET: z.string().default(''),
  SESSION_IDLE_TIMEOUT_MIN: z.coerce.number().int().positive().default(30),

  AI_SERVICE_URL: z.url().default('http://localhost:8000'),
});

export type Env = z.infer<typeof EnvSchema>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const parsed = EnvSchema.safeParse(source);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join('.')}: ${i.message}`)
      .join('\n');
    throw new Error(`Invalid environment configuration:\n${issues}`);
  }
  const env = parsed.data;
  if (env.NODE_ENV === 'production' && env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters in production.');
  }
  return env;
}

export function bucketNames(env: Env): string[] {
  return [
    env.S3_BUCKET_RECORDINGS,
    env.S3_BUCKET_SLIDES,
    env.S3_BUCKET_SNAPSHOTS,
    env.S3_BUCKET_FILES,
    env.S3_BUCKET_FACES,
  ];
}
