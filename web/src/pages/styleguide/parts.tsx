import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function GuideSection({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-mist pt-10 pb-14 first:border-t-0 first:pt-0"
    >
      <h2 className="text-xl">{title}</h2>
      {intro ? <p className="mt-2 max-w-[72ch] text-slate">{intro}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** A labelled panel for one demo. */
export function DemoPanel({
  title,
  spec,
  children,
  className,
  action,
}: {
  title: string;
  /** Timing / easing in one line, e.g. "300 ms · ease-out (0.22, 1, 0.36, 1)". */
  spec?: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div className={cn('flex flex-col rounded-lg border border-mist bg-surface', className)}>
      <div className="flex items-start justify-between gap-3 border-b border-mist px-4 py-3">
        <div className="min-w-0">
          <p className="text-sm font-bold text-ink">{title}</p>
          {spec ? <p className="mt-0.5 text-xs text-slate tabular-nums">{spec}</p> : null}
        </div>
        {action}
      </div>
      <div className="flex-1 p-4">{children}</div>
    </div>
  );
}
