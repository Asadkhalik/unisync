import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

interface CountUpProps {
  value: number;
  /** Seconds. Kept under 1 s; the number is readable at every frame. */
  duration?: number;
  className?: string;
}

/**
 * Counts up from 0 to `value` once, when first scrolled into view (attendance
 * summary, dashboard numbers). Tabular numerals keep the width steady.
 * Updates textContent directly so React doesn't re-render every frame.
 */
export function CountUp({ value, duration = 0.8, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;
    if (reduce) {
      node.textContent = String(value);
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)} aria-label={String(value)}>
      0
    </span>
  );
}
