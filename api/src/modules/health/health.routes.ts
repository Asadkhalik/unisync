import { Router } from 'express';

/** A named dependency check; resolves with a short detail or throws. */
export type HealthCheck = () => Promise<string>;

export interface ServiceStatus {
  ok: boolean;
  detail: string;
  ms: number;
}

/**
 * Services the platform cannot run without. The AI service is deliberately
 * NOT core: classes, recording, attendance and quizzes must keep working
 * when AI is down (architecture principle), so AI being down is reported
 * but doesn't make the API unhealthy.
 */
const NON_CORE = new Set(['ai']);

async function runCheck(check: HealthCheck, timeoutMs: number): Promise<ServiceStatus> {
  const started = performance.now();
  try {
    const detail = await Promise.race([
      check(),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('timed out')), timeoutMs),
      ),
    ]);
    return { ok: true, detail, ms: Math.round(performance.now() - started) };
  } catch (err) {
    return { ok: false, detail: describeError(err), ms: Math.round(performance.now() - started) };
  }
}

/** Turn driver errors into something readable ("ECONNREFUSED" instead of "AggregateError"). */
export function describeError(err: unknown): string {
  if (!(err instanceof Error)) return String(err);
  const code = (e: unknown) => (e && typeof e === 'object' && 'code' in e ? String(e.code) : '');
  if (err instanceof AggregateError && err.errors.length) return describeError(err.errors[0]);
  const cause = (err as Error & { cause?: unknown }).cause;
  if (err.message === 'fetch failed' && cause) return code(cause) || describeError(cause);
  return code(err) && !err.message ? code(err) : err.message || code(err) || err.name;
}

export function healthRouter(checks: Record<string, HealthCheck>, timeoutMs = 2_500): Router {
  const router = Router();

  /** Liveness: the process is up. */
  router.get('/live', (_req, res) => {
    res.json({ status: 'ok' });
  });

  /** Readiness: every dependency, checked in parallel. 503 if a core one is down. */
  router.get('/', async (_req, res) => {
    const names = Object.keys(checks);
    const results = await Promise.all(names.map((n) => runCheck(checks[n]!, timeoutMs)));
    const services = Object.fromEntries(names.map((n, i) => [n, results[i]!]));
    const coreDown = names.filter((n, i) => !NON_CORE.has(n) && !results[i]!.ok);
    const anyDown = results.some((r) => !r.ok);

    res.status(coreDown.length ? 503 : 200).json({
      status: coreDown.length ? 'down' : anyDown ? 'degraded' : 'ok',
      time: new Date().toISOString(),
      services,
    });
  });

  return router;
}
