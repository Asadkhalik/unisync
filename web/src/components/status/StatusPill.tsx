import type { LucideIcon } from 'lucide-react';
import {
  CircleCheck,
  CircleDashed,
  CircleX,
  Clock3,
  FileClock,
  ShieldAlert,
  VideoOff,
  Check,
  TriangleAlert,
  Hourglass,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Status pill. Colour is ALWAYS paired with an icon and a text label
 * (never colour alone). Static by design: status pills do not animate on
 * their own; a parent may animate the change between statuses.
 */

export type StatusTone = 'success' | 'warning' | 'danger' | 'neutral' | 'info';

export type StatusKind =
  // attendance
  | 'present'
  | 'late'
  | 'absent'
  // class compliance
  | 'held'
  | 'short'
  | 'notHeld'
  | 'recordingMissing'
  | 'scheduled'
  // notes
  | 'published'
  | 'pendingReview'
  | 'generating'
  | 'failed'
  // quiz
  | 'answerSaved'
  | 'strike1'
  | 'strike2'
  | 'strike3';

interface StatusDef {
  label: string;
  tone: StatusTone;
  icon: LucideIcon;
}

export const STATUS: Record<StatusKind, StatusDef> = {
  present: { label: 'Present', tone: 'success', icon: CircleCheck },
  late: { label: 'Late', tone: 'warning', icon: Clock3 },
  absent: { label: 'Absent', tone: 'danger', icon: CircleX },
  held: { label: 'Held', tone: 'success', icon: CircleCheck },
  short: { label: 'Short', tone: 'warning', icon: Hourglass },
  notHeld: { label: 'Not held', tone: 'danger', icon: CircleX },
  recordingMissing: { label: 'Recording missing', tone: 'danger', icon: VideoOff },
  scheduled: { label: 'Scheduled', tone: 'neutral', icon: CircleDashed },
  published: { label: 'Published', tone: 'success', icon: CircleCheck },
  pendingReview: { label: 'Pending review', tone: 'warning', icon: FileClock },
  generating: { label: 'Generating', tone: 'info', icon: CircleDashed },
  failed: { label: 'Failed', tone: 'danger', icon: TriangleAlert },
  answerSaved: { label: 'Answer saved', tone: 'success', icon: Check },
  strike1: { label: 'Strike 1 of 3', tone: 'warning', icon: ShieldAlert },
  strike2: { label: 'Strike 2 of 3', tone: 'warning', icon: ShieldAlert },
  strike3: { label: 'Strike 3 of 3', tone: 'danger', icon: ShieldAlert },
};

const toneClass: Record<StatusTone, string> = {
  success: 'bg-success/12 text-success-text border-success/25',
  warning: 'bg-warning/14 text-warning-text border-warning/30',
  danger: 'bg-danger/12 text-danger-text border-danger/25',
  info: 'bg-turquoise/12 text-turquoise-text border-turquoise/25',
  neutral: 'bg-subtle text-slate border-mist',
};

interface StatusPillProps {
  status: StatusKind;
  /** Override the default label (e.g. "Late · 14 min"). */
  label?: string;
  className?: string;
}

export function StatusPill({ status, label, className }: StatusPillProps) {
  const def = STATUS[status];
  const Icon = def.icon;
  return (
    <span
      data-tone={def.tone}
      className={cn(
        'inline-flex h-6 items-center gap-1.5 rounded-sm border px-2 text-xs font-medium whitespace-nowrap',
        toneClass[def.tone],
        className,
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden />
      {label ?? def.label}
    </span>
  );
}
