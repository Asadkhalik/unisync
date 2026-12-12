import express, { type ErrorRequestHandler, type Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';
import { logger } from './lib/logger.js';
import { healthRouter, type HealthCheck } from './modules/health/health.routes.js';

export interface AppDeps {
  appUrl: string;
  healthChecks: Record<string, HealthCheck>;
}

/**
 * API Gateway (Express). Step 3 adds the auth middleware (Google OAuth → JWT)
 * and role checks that every feature route sits behind.
 */
export function createApp({ appUrl, healthChecks }: AppDeps): Express {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(cors({ origin: appUrl, credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  if (process.env.NODE_ENV !== 'test') {
    app.use(
      pinoHttp({
        logger,
        autoLogging: { ignore: (req) => req.url?.startsWith('/api/health') ?? false },
      }),
    );
  }

  app.use('/api/health', healthRouter(healthChecks));

  // Unknown API route
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'No such endpoint.' } });
  });

  // Last-resort error handler: never leak stack traces to clients.
  const onError: ErrorRequestHandler = (err, req, res, _next) => {
    logger.error({ err, url: req.url }, 'Unhandled error');
    res
      .status(500)
      .json({ error: { code: 'INTERNAL', message: 'Something went wrong. Please try again.' } });
  };
  app.use(onError);

  return app;
}
