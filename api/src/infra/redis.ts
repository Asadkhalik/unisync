import { Redis } from 'ioredis';
import type { Env } from '../config/env.js';

/** Shared Redis connection (cache, sessions, rate limits; BullMQ gets its own in Step 5). */
export function createRedis(env: Env): Redis {
  const redis = new Redis(env.REDIS_URL, {
    lazyConnect: true,
    maxRetriesPerRequest: 1,
    enableOfflineQueue: false,
    retryStrategy: (times) => Math.min(times * 500, 5_000),
  });
  redis.on('error', () => {}); // reported through /api/health instead of crashing
  return redis;
}

export async function checkRedis(redis: Redis): Promise<string> {
  if (redis.status === 'wait') await redis.connect();
  const pong = await redis.ping();
  if (pong !== 'PONG') throw new Error(`unexpected reply: ${pong}`);
  return 'PONG';
}
