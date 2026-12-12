import { cn } from '@/lib/utils';

/** 8-point khatam star (two overlapping squares), outer radius 15 in a 32 box. */
const STAR =
  'M16 1L20.39 5.39L26.61 5.39L26.61 11.61L31 16L26.61 20.39L26.61 26.61L20.39 26.61L16 31L11.61 26.61L5.39 26.61L5.39 20.39L1 16L5.39 11.61L5.39 5.39L11.61 5.39Z';
/** The same star at 40% scale, for the turquoise centre (like a glazed tile inlay). */
const INNER =
  'M16 9.8L17.82 11.62L20.38 11.62L20.38 14.18L22.2 16L20.38 17.82L20.38 20.38L17.82 20.38L16 22.2L14.18 20.38L11.62 20.38L11.62 17.82L9.8 16L11.62 14.18L11.62 11.62L14.18 11.62Z';

/**
 * UniSync mark: a cobalt 8-point Multani star with a turquoise star inlay.
 * `onDark` uses the lightened brand shades for the ink sidebar.
 */
export function LogoMark({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  const cobalt = onDark ? '#6F9BE8' : 'var(--cobalt)';
  const turquoise = onDark ? '#4CC3BE' : 'var(--turquoise)';
  const ground = onDark ? 'var(--sidebar)' : 'var(--surface)';
  return (
    <svg viewBox="0 0 32 32" className={cn('size-7', className)} aria-hidden focusable="false">
      <path d={STAR} fill={cobalt} />
      <path d={INNER} fill={ground} transform="rotate(22.5 16 16)" />
      <path
        d={INNER}
        fill={turquoise}
        transform="translate(16 16) scale(0.62) translate(-16 -16)"
      />
    </svg>
  );
}

export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark onDark={onDark} />
      <span
        className={cn(
          'text-lg leading-none font-bold tracking-[-0.02em]',
          onDark ? 'text-sidebar-foreground' : 'text-ink',
        )}
      >
        UniSync
      </span>
    </span>
  );
}
