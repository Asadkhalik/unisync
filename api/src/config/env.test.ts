import { describe, expect, it } from 'vitest';
import { loadEnv } from './env.js';

describe('loadEnv', () => {
  it('applies development defaults', () => {
    const env = loadEnv({});
    expect(env.API_PORT).toBe(4000);
    expect(env.SESSION_IDLE_TIMEOUT_MIN).toBe(30);
    expect(env.SIGNED_URL_TTL_SEC).toBe(3600);
  });

  it('parses the allowed email domains list', () => {
    const env = loadEnv({ ALLOWED_EMAIL_DOMAINS: ' Gmail.com, cuisahiwal.edu.pk ,' });
    expect(env.ALLOWED_EMAIL_DOMAINS).toEqual(['gmail.com', 'cuisahiwal.edu.pk']);
  });

  it('rejects malformed values with a readable message', () => {
    expect(() => loadEnv({ API_PORT: 'abc' })).toThrow(/API_PORT/);
  });

  it('requires a strong JWT secret in production', () => {
    expect(() => loadEnv({ NODE_ENV: 'production', JWT_SECRET: 'short' })).toThrow(/JWT_SECRET/);
  });
});
