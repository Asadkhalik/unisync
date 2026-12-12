import { createServer } from 'node:http';
import { loadEnv } from './config/env.js';
import { logger } from './lib/logger.js';
import { createApp } from './app.js';
import { createDbPool, checkDb } from './infra/db.js';
import { createRedis, checkRedis } from './infra/redis.js';
import { createStorage, ensureBuckets, checkStorage } from './infra/storage.js';
import { probeHttp, livekitHttpUrl } from './infra/http-probe.js';
import { createRealtimeGateway } from './realtime/gateway.js';

const env = loadEnv();

const db = createDbPool(env);
const redis = createRedis(env);
const s3 = createStorage(env);

const app = createApp({
  appUrl: env.APP_URL,
  healthChecks: {
    postgres: () => checkDb(db),
    redis: () => checkRedis(redis),
    storage: () => checkStorage(s3, env),
    livekit: () => probeHttp(livekitHttpUrl(env.LIVEKIT_URL)),
    ai: () => probeHttp(`${env.AI_SERVICE_URL}/health`),
  },
});

const server = createServer(app);
const io = createRealtimeGateway(server, env.APP_URL);

server.listen(env.API_PORT, () => {
  logger.info(`UniSync API listening on http://localhost:${env.API_PORT}  (health: /api/health)`);
});

// Storage may still be booting; create buckets in the background and retry a few times.
void (async () => {
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const created = await ensureBuckets(s3, env);
      if (created.length) logger.info({ created }, 'Created storage buckets');
      return;
    } catch {
      await new Promise((r) => setTimeout(r, attempt * 2_000));
    }
  }
  logger.warn('Object storage unreachable; buckets not verified. Is Docker running?');
})();

async function shutdown(signal: string) {
  logger.info(`${signal} received, shutting down`);
  io.close();
  server.close();
  await Promise.allSettled([db.end(), redis.quit()]);
  process.exit(0);
}
process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
