import { describe, expect, it } from 'vitest';
import { navHref, PORTALS, ROLES } from '@/config/portals';

describe('portal configuration', () => {
  it.each(ROLES)('%s portal starts with a dashboard and has unique paths', (role) => {
    const nav = PORTALS[role].nav;
    expect(nav[0]?.path).toBe('');
    const paths = nav.map((n) => n.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('builds hrefs under the portal base path', () => {
    expect(navHref('teacher', '')).toBe('/teacher');
    expect(navHref('teacher', 'schedule')).toBe('/teacher/schedule');
  });
});
