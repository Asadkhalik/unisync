import { describe, expect, it } from 'vitest';
import { greeting, pktHour } from '@/lib/time';

describe('PKT time helpers', () => {
  it('converts UTC to Pakistan time (UTC+5)', () => {
    expect(pktHour(new Date('2026-12-12T04:00:00Z'))).toBe(9);
  });

  it('greets by PKT hour', () => {
    expect(greeting(new Date('2026-12-12T04:00:00Z'))).toBe('Good morning'); // 9 AM
    expect(greeting(new Date('2026-12-12T09:30:00Z'))).toBe('Good afternoon'); // 2:30 PM
    expect(greeting(new Date('2026-12-12T15:00:00Z'))).toBe('Good evening'); // 8 PM
  });
});
