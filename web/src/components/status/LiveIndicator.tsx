import { cn } from '@/lib/utils';

/**
 * The "Live" indicator, the only use of the live red. The dot "breathes"
 * (a ring that scales out and fades, transform + opacity only). Under
 * reduced motion the ring is hidden and the solid dot stays.
 */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex size-2.5', className)} aria-hidden>
      <span className="absolute inset-0 rounded-full bg-live motion-safe:animate-breathe" />
      <span className="relative inline-flex size-2.5 rounded-full bg-live" />
    </span>
  );
}

export function LiveIndicator({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center gap-2 rounded-sm border border-live/30 bg-live/10 px-2 text-xs font-bold text-danger-text',
        className,
      )}
    >
      <LiveDot />
      Live
    </span>
  );
}
