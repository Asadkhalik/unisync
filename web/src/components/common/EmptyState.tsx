import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { TilePattern } from '@/components/brand/TilePattern';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  /** Explain what will appear here, and when. */
  description: ReactNode;
  /** The next action the user can take. Every empty state needs one. */
  actions?: ReactNode;
  className?: string;
}

/**
 * Empty state: says what will appear and offers the next action. Carries a
 * faint corner of the Multani tile pattern (one of the three places it is allowed).
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  actions,
  className,
}: EmptyStateProps) {
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden rounded-lg border border-mist bg-surface px-6 py-10 sm:px-10 sm:py-12',
        className,
      )}
    >
      <TilePattern
        cols={4}
        rows={3}
        className="absolute -top-6 -right-10 -z-10 h-56 w-72 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)] text-pattern opacity-[0.09]"
      />
      <div className="flex size-11 items-center justify-center rounded-md border border-mist bg-porcelain text-cobalt">
        <Icon className="size-5" aria-hidden />
      </div>
      <h2 className="mt-5 text-lg">{title}</h2>
      <p className="mt-2 max-w-[60ch] text-slate">{description}</p>
      {actions ? <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div> : null}
    </section>
  );
}
