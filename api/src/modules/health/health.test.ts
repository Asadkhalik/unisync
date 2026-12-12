import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../app.js';
import type { HealthCheck } from './health.routes.js';

const ok: HealthCheck = async () => 'fine';
const fail: HealthCheck = async () => {
  throw new Error('connection refused');
};
const hang: HealthCheck = () => new Promise(() => {});

const appWith = (checks: Record<string, HealthCheck>) =>
  createApp({ appUrl: 'http://localhost:5173', healthChecks: checks });

describe('GET /api/health', () => {
  it('is ok when every service is up', async () => {
    const res = await request(appWith({ postgres: ok, redis: ok, ai: ok })).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.services.postgres).toMatchObject({ ok: true, detail: 'fine' });
  });

  it('returns 503 when a core service is down', async () => {
    const res = await request(appWith({ postgres: fail, redis: ok })).get('/api/health');
    expect(res.status).toBe(503);
    expect(res.body.status).toBe('down');
    expect(res.body.services.postgres).toMatchObject({ ok: false, detail: 'connection refused' });
  });

  it('stays available (degraded) when only the AI service is down', async () => {
    const res = await request(appWith({ postgres: ok, redis: ok, ai: fail })).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('degraded');
  });

  it('times out a hanging check instead of hanging the request', async () => {
    const res = await request(appWith({ postgres: hang })).get('/api/health');
    expect(res.status).toBe(503);
    expect(res.body.services.postgres.detail).toBe('timed out');
  }, 5_000);
});

describe('API basics', () => {
  it('liveness always answers', async () => {
    const res = await request(appWith({})).get('/api/health/live');
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('returns JSON 404 for unknown endpoints', async () => {
    const res = await request(appWith({})).get('/api/nope');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  it('sets security headers and hides Express', async () => {
    const res = await request(appWith({})).get('/api/health/live');
    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });
});
