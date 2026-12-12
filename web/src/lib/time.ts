/** All UniSync times are shown in Pakistan time (PKT, UTC+5, no DST). */
export const PKT_TIME_ZONE = 'Asia/Karachi';

/** Hour of the day (0–23) in PKT for the given instant. */
export function pktHour(date: Date = new Date()): number {
  return Number(
    new Intl.DateTimeFormat('en-GB', {
      hour: 'numeric',
      hourCycle: 'h23',
      timeZone: PKT_TIME_ZONE,
    }).format(date),
  );
}

/** "Good morning" / "Good afternoon" / "Good evening", by PKT hour. */
export function greeting(date: Date = new Date()): string {
  const h = pktHour(date);
  if (h >= 5 && h < 12) return 'Good morning';
  if (h >= 12 && h < 17) return 'Good afternoon';
  return 'Good evening';
}

/** e.g. "Saturday, 12 December 2026" in PKT. */
export function formatLongDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: PKT_TIME_ZONE,
  }).format(date);
}
