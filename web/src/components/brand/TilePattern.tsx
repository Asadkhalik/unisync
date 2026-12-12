import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

/**
 * Multani tile pattern: a lattice of 8-point stars (khatam: two interlaced
 * squares) joined by straight girih lines, with small diamonds where four
 * tiles meet. Drawn as SVG strokes at low opacity.
 *
 * Use ONLY on the login page, empty states and the class-ended screen,
 * never as wallpaper behind content (Section 9.1).
 *
 * `draw` makes it draw itself once, line by line, sweeping from the top-left
 * corner (the login signature motion). It then stays still. With
 * prefers-reduced-motion it simply appears.
 */

interface TilePatternProps {
  cols?: number;
  rows?: number;
  /** Cell size in SVG units. */
  cell?: number;
  /** Draw line by line once on mount. */
  draw?: boolean;
  /** Seconds before drawing starts. */
  delay?: number;
  strokeWidth?: number;
  className?: string;
}

interface Segment {
  d: string;
  /** Order in the sweep, used for stagger. */
  order: number;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function buildSegments(cols: number, rows: number, s: number): Segment[] {
  const c = s / 2;
  const a = s * 0.24; // half-side of the upright square
  const R = a * Math.SQRT2; // radius of the rotated square
  const d = s * 0.11; // diamond radius at grid vertices
  const segs: Segment[] = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * s;
      const y = row * s;
      const cx = x + c;
      const cy = y + c;
      const order = col + row;

      // Rotated square (diamond) of the star
      segs.push({
        d: `M${r1(cx)} ${r1(cy - R)}L${r1(cx + R)} ${r1(cy)}L${r1(cx)} ${r1(cy + R)}L${r1(cx - R)} ${r1(cy)}Z`,
        order,
      });
      // Upright square of the star
      segs.push({
        d: `M${r1(cx - a)} ${r1(cy - a)}H${r1(cx + a)}V${r1(cy + a)}H${r1(cx - a)}Z`,
        order: order + 0.35,
      });
      // Girih lines: star tips to edge midpoints, square corners to the vertex diamonds
      const e = d / 2;
      segs.push({
        d: [
          `M${r1(cx + R)} ${r1(cy)}H${r1(x + s)}`,
          `M${r1(cx - R)} ${r1(cy)}H${r1(x)}`,
          `M${r1(cx)} ${r1(cy - R)}V${r1(y)}`,
          `M${r1(cx)} ${r1(cy + R)}V${r1(y + s)}`,
          `M${r1(cx + a)} ${r1(cy + a)}L${r1(x + s - e)} ${r1(y + s - e)}`,
          `M${r1(cx - a)} ${r1(cy + a)}L${r1(x + e)} ${r1(y + s - e)}`,
          `M${r1(cx + a)} ${r1(cy - a)}L${r1(x + s - e)} ${r1(y + e)}`,
          `M${r1(cx - a)} ${r1(cy - a)}L${r1(x + e)} ${r1(y + e)}`,
        ].join(''),
        order: order + 0.7,
      });
    }
  }

  // Diamonds where four tiles meet
  for (let row = 0; row <= rows; row++) {
    for (let col = 0; col <= cols; col++) {
      const vx = col * s;
      const vy = row * s;
      segs.push({
        d: `M${r1(vx)} ${r1(vy - d)}L${r1(vx + d)} ${r1(vy)}L${r1(vx)} ${r1(vy + d)}L${r1(vx - d)} ${r1(vy)}Z`,
        order: col + row + 0.9,
      });
    }
  }
  return segs;
}

export function TilePattern({
  cols = 8,
  rows = 10,
  cell = 96,
  draw = false,
  delay = 0.15,
  strokeWidth = 1.25,
  className,
}: TilePatternProps) {
  const reduce = useReducedMotion();
  const segments = useMemo(() => buildSegments(cols, rows, cell), [cols, rows, cell]);
  const animate = draw && !reduce;

  // Stagger so the whole sweep finishes in about 2.4 s; it never blocks the UI.
  const maxOrder = cols + rows;
  const step = 1.5 / maxOrder;

  return (
    <svg
      viewBox={`0 0 ${cols * cell} ${rows * cell}`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      className={cn('pointer-events-none select-none', className)}
    >
      {segments.map((seg, i) =>
        animate ? (
          <motion.path
            key={i}
            d={seg.d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: {
                delay: delay + seg.order * step,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              },
              opacity: { delay: delay + seg.order * step, duration: 0.2 },
            }}
          />
        ) : (
          <path key={i} d={seg.d} />
        ),
      )}
    </svg>
  );
}
