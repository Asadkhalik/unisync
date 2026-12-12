import { pino } from 'pino';

const isDev = process.env.NODE_ENV !== 'production';

/** Structured JSON logs in production, readable lines in development. */
export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  // Never log credentials or tokens.
  redact: ['req.headers.authorization', 'req.headers.cookie', '*.password', '*.token', '*.secret'],
  ...(isDev && process.env.NODE_ENV !== 'test'
    ? {
        transport: {
          target: 'pino-pretty',
          options: { translateTime: 'SYS:HH:MM:ss', ignore: 'pid,hostname' },
        },
      }
    : {}),
});
