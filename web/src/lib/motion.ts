/**
 * Shared Motion presets (Section 9.5).
 *
 * Rules these presets encode:
 *  - animate only transform + opacity
 *  - micro-interactions 150–200 ms, panels/dialogs/drawers 250–350 ms, nothing blocking > 500 ms
 *  - entrances ease with cubic-bezier(0.22, 1, 0.36, 1); layout/toggles/drag use a spring (300 / 30)
 *  - reduced motion: <MotionConfig reducedMotion="user"> at the root strips transforms
 *    and keeps opacity. For non-transform effects (SVG line drawing, count-up) use
 *    `useReducedMotion()` and skip the animation.
 */
import type { Transition, Variants } from 'motion/react';

export { useReducedMotion } from 'motion/react';

export const duration = {
  /** Press, tick, hover, toggle: 160 ms */
  micro: 0.16,
  /** Menus, popovers, list items: 200 ms */
  short: 0.2,
  /** Panels, dialogs, drawers: 300 ms */
  panel: 0.3,
  /** Ceiling for anything the user waits on */
  max: 0.5,
} as const;

export const ease = {
  entrance: [0.22, 1, 0.36, 1],
  exit: [0.4, 0, 1, 1],
} as const satisfies Record<string, [number, number, number, number]>;

export const spring = {
  /** Layout changes, toggles, drag, reordering */
  layout: { type: 'spring', stiffness: 300, damping: 30 },
  /** Small elements popping in (raised hands, citation chips) */
  pop: { type: 'spring', stiffness: 420, damping: 24 },
} as const satisfies Record<string, Transition>;

export const transition = {
  micro: { duration: duration.micro, ease: ease.entrance },
  short: { duration: duration.short, ease: ease.entrance },
  panel: { duration: duration.panel, ease: ease.entrance },
  exit: { duration: duration.short, ease: ease.exit },
} as const satisfies Record<string, Transition>;

/** Ready-made variants. Use with `initial="hidden" animate="visible" exit="exit"`. */
export const variants = {
  /** Plain fade: "Answer saved", cross-fades, overlays. */
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: transition.micro },
    exit: { opacity: 0, transition: transition.micro },
  },
  /** Panels and dialogs rising into place. */
  rise: {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: transition.panel },
    exit: { opacity: 0, y: 4, transition: transition.exit },
  },
  /** Things arriving from above: strike warning panel, banners. */
  slideDown: {
    hidden: { opacity: 0, y: -16 },
    visible: { opacity: 1, y: 0, transition: transition.panel },
    exit: { opacity: 0, y: -8, transition: transition.exit },
  },
  /** Raised hands, citation chips, new items in a list. */
  pop: {
    hidden: { opacity: 0, scale: 0.6 },
    visible: { opacity: 1, scale: 1, transition: spring.pop },
    exit: { opacity: 0, scale: 0.8, transition: transition.exit },
  },
  /** New slide thumbnail entering the slide timeline strip from the right. */
  slideIn: {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0, transition: transition.panel },
    exit: { opacity: 0, transition: transition.exit },
  },
} as const satisfies Record<string, Variants>;

/** One small shake (strike warning). 360 ms, transform only. */
export const shake = {
  x: [0, -6, 6, -4, 3, 0],
  transition: { duration: 0.36, ease: 'easeInOut' },
} as const;

/** Bell swings once when a notification arrives. 500 ms. */
export const swing = {
  rotate: [0, 16, -12, 7, -3, 0],
  transition: { duration: 0.5, ease: 'easeInOut' },
} as const;
