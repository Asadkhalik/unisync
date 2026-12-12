import { useState } from 'react';
import { toast } from 'sonner';
import { Play, RefreshCw, Send, Trash2, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { StatusPill, type StatusKind } from '@/components/status/StatusPill';
import { LiveIndicator } from '@/components/status/LiveIndicator';
import { GuideSection, DemoPanel } from './parts';

/* ── Colours ──────────────────────────────────────────────────────── */

interface Swatch {
  token: string;
  light: string;
  dark: string;
  use: string;
  /** Token used for the text sample on top of this colour, if any. */
  onToken?: string;
}

const BRAND: Swatch[] = [
  { token: 'porcelain', light: '#F6F8FB', dark: '#0E1729', use: 'App background' },
  { token: 'surface', light: '#FFFFFF', dark: '#16233A', use: 'Panels, tables, dialogs' },
  { token: 'ink', light: '#14213D', dark: '#E6ECF5', use: 'Main text' },
  { token: 'sidebar', light: '#14213D', dark: '#0A1222', use: 'Left navigation' },
  {
    token: 'cobalt',
    light: '#1F4E9E',
    dark: '#6F9BE8',
    use: 'Primary actions, links, focus',
    onToken: 'cobalt-foreground',
  },
  { token: 'turquoise', light: '#2A9D99', dark: '#4CC3BE', use: 'AI features, progress' },
  { token: 'mist', light: '#DDE5F0', dark: '#2A3B5A', use: 'Borders, dividers' },
  { token: 'slate', light: '#5B6B85', dark: '#9AA8C0', use: 'Secondary text' },
];

const STATUS_SWATCHES: Swatch[] = [
  {
    token: 'success',
    light: '#2E8B62',
    dark: '#5BC08F',
    use: 'Present, Held, Published · text #236B4B',
  },
  {
    token: 'warning',
    light: '#D9962B',
    dark: '#E9B460',
    use: 'Late, Short, Pending · text #8A5A0F',
  },
  {
    token: 'danger',
    light: '#C0443A',
    dark: '#EC7B70',
    use: 'Absent, Not held, Strike 3 · text #A1372E',
  },
  { token: 'live', light: '#E0554A', dark: '#F06A5F', use: 'The "Live" indicator only' },
];

function SwatchCard({ s }: { s: Swatch }) {
  return (
    <div className="overflow-hidden rounded-lg border border-mist bg-surface">
      <div
        className="flex h-20 items-end border-b border-mist p-3"
        style={{ background: `var(--${s.token})` }}
      >
        {s.onToken ? (
          <span className="text-sm font-medium" style={{ color: `var(--${s.onToken})` }}>
            Start class
          </span>
        ) : null}
      </div>
      <div className="p-3">
        <p className="text-sm font-bold text-ink">{s.token}</p>
        <p className="mt-0.5 text-xs text-slate tabular-nums">
          {s.light} · dark {s.dark}
        </p>
        <p className="mt-1 text-xs text-slate">{s.use}</p>
      </div>
    </div>
  );
}

export function ColorsSection() {
  return (
    <GuideSection
      id="colors"
      title="Colour"
      intro="Multani Blue: cobalt and turquoise on porcelain white. Status colours always come with an icon and a word. Small text in turquoise, success and saffron uses a darker shade of the same hue so it passes WCAG AA."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {BRAND.map((s) => (
          <SwatchCard key={s.token} s={s} />
        ))}
      </div>
      <p className="mt-8 mb-3 text-sm font-bold text-ink">Status</p>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {STATUS_SWATCHES.map((s) => (
          <SwatchCard key={s.token} s={s} />
        ))}
      </div>
    </GuideSection>
  );
}

/* ── Typography ───────────────────────────────────────────────────── */

const SCALE = [
  {
    size: 'text-2xl',
    px: 32,
    sample: 'CSC-301 Software Design and Architecture',
    weight: 'font-bold',
  },
  { size: 'text-xl', px: 24, sample: 'Attendance for BSE-5A', weight: 'font-bold' },
  { size: 'text-lg', px: 20, sample: 'Lecture 12: Layered architecture', weight: 'font-bold' },
  {
    size: 'text-base',
    px: 16,
    sample: 'Draft notes are ready for your review. Students see them only after you publish.',
    weight: 'font-normal',
  },
  {
    size: 'text-sm',
    px: 14,
    sample: 'Joined 11:04 AM · left 12:15 PM · 71 minutes attended',
    weight: 'font-normal',
  },
  {
    size: 'text-xs',
    px: 12,
    sample: 'Recording ready about 10 minutes after class ends',
    weight: 'font-medium',
  },
] as const;

export function TypographySection() {
  return (
    <GuideSection
      id="type"
      title="Typography"
      intro="Satoshi for all interface text. Hierarchy comes from size and weight, not extra fonts. Sentence case everywhere."
    >
      <div className="divide-y divide-mist rounded-lg border border-mist bg-surface">
        {SCALE.map((t) => (
          <div
            key={t.size}
            className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-baseline sm:gap-6"
          >
            <span className="w-20 shrink-0 text-xs text-slate tabular-nums">{t.px} px</span>
            <span className={`${t.size} ${t.weight} text-ink`}>{t.sample}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <DemoPanel title="Tabular numbers" spec="font-variant-numeric: tabular-nums">
          <div className="space-y-1 text-lg font-medium text-ink tabular-nums">
            <p>Time left 18:07</p>
            <p>Time left 11:41</p>
            <p>Marks 17.5 / 20</p>
          </div>
          <p className="mt-3 text-sm text-slate">
            Timers, minutes, marks and dashboard numbers never shift width.
          </p>
        </DemoPanel>
        <DemoPanel title="Urdu (Noto Nastaliq Urdu)" spec='dir="rtl" · line-height 2.2'>
          <p lang="ur" className="urdu text-lg text-ink">
            یہ موضوع اس کورس کے مواد میں شامل نہیں ہے۔ براہِ کرم لیکچر کے نوٹس دیکھیں۔
          </p>
          <p className="mt-3 text-sm text-slate">
            "This topic is not covered in this course material. Please check the lecture notes."
          </p>
        </DemoPanel>
      </div>
    </GuideSection>
  );
}

/* ── Shape and depth ──────────────────────────────────────────────── */

export function ShapeSection() {
  return (
    <GuideSection
      id="shape"
      title="Shape and depth"
      intro="Radius follows hierarchy. Depth comes from borders and surface colour; only floating elements (menus, dialogs, toasts) get a shadow."
    >
      <div className="flex flex-wrap items-end gap-6">
        <div>
          <div className="flex h-10 w-40 items-center rounded-sm border border-control-border bg-surface px-3 text-sm text-slate">
            Input
          </div>
          <p className="mt-2 text-xs text-slate">6 px · inputs, pills, chips</p>
        </div>
        <div>
          <div className="flex h-10 w-40 items-center justify-center rounded-md bg-cobalt text-sm font-medium text-cobalt-foreground">
            Button
          </div>
          <p className="mt-2 text-xs text-slate">10 px · buttons</p>
        </div>
        <div>
          <div className="h-24 w-48 rounded-lg border border-mist bg-surface" />
          <p className="mt-2 text-xs text-slate">14 px · panels, dialogs</p>
        </div>
        <div>
          <div className="h-24 w-48 rounded-lg border border-mist bg-raised shadow-float" />
          <p className="mt-2 text-xs text-slate">Floating shadow · menus, toasts</p>
        </div>
      </div>
    </GuideSection>
  );
}

/* ── Buttons ──────────────────────────────────────────────────────── */

export function ButtonsSection() {
  const [loading, setLoading] = useState(false);
  const fakeSave = () => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      toast.success('Attendance confirmed', { description: 'CSC-301 · BSE-5A · 12 Dec 2026' });
    }, 1400);
  };

  return (
    <GuideSection
      id="buttons"
      title="Buttons"
      intro="Labels say exactly what happens. Pressing scales to 98% for 150 ms. Spinners appear only inside buttons."
    >
      <div className="space-y-6 rounded-lg border border-mist bg-surface p-5">
        <div className="flex flex-wrap items-center gap-3">
          <Button>
            <Video aria-hidden />
            Start class
          </Button>
          <Button variant="secondary">Export CSV</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="ai">
            <RefreshCw aria-hidden />
            Regenerate section
          </Button>
          <Button variant="danger">
            <Trash2 aria-hidden />
            Remove student
          </Button>
          <Button variant="link">View recording</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Publish notes</Button>
          <Button size="md">Publish notes</Button>
          <Button size="lg">Publish notes</Button>
          <Button size="icon" variant="secondary" aria-label="Play recording">
            <Play aria-hidden />
          </Button>
          <Button size="icon-sm" variant="ghost" aria-label="Send message">
            <Send aria-hidden />
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button loading={loading} onClick={fakeSave}>
            {loading ? 'Confirming…' : 'Confirm attendance'}
          </Button>
          <Button disabled>Join class</Button>
        </div>
      </div>
    </GuideSection>
  );
}

/* ── Inputs ───────────────────────────────────────────────────────── */

export function InputsSection() {
  const [captions, setCaptions] = useState(true);
  return (
    <GuideSection id="inputs" title="Inputs">
      <div className="grid gap-6 rounded-lg border border-mist bg-surface p-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="sg-title">Class title</Label>
          <Input id="sg-title" placeholder="e.g. Lecture 13: Microservices" />
          <p className="text-xs text-slate">Students see this in their timetable.</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="sg-reason">Reason for change</Label>
          <Input id="sg-reason" aria-invalid defaultValue="" aria-describedby="sg-reason-err" />
          <p id="sg-reason-err" className="text-xs font-medium text-danger-text">
            Enter a reason. Attendance changes are logged.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="sg-disabled">Registration no.</Label>
          <Input id="sg-disabled" disabled defaultValue="FA22-BSE-041" />
        </div>
        <div className="flex items-center gap-3 self-end pb-2">
          <Switch id="sg-captions" checked={captions} onCheckedChange={setCaptions} />
          <Label htmlFor="sg-captions">Show live captions</Label>
        </div>
      </div>
    </GuideSection>
  );
}

/* ── Status pills ─────────────────────────────────────────────────── */

const PILL_GROUPS: { label: string; items: StatusKind[] }[] = [
  { label: 'Attendance', items: ['present', 'late', 'absent'] },
  {
    label: 'Class compliance',
    items: ['scheduled', 'held', 'short', 'notHeld', 'recordingMissing'],
  },
  { label: 'Lecture notes', items: ['generating', 'pendingReview', 'published', 'failed'] },
  { label: 'Quiz', items: ['answerSaved', 'strike1', 'strike2', 'strike3'] },
];

export function PillsSection() {
  return (
    <GuideSection
      id="pills"
      title="Status pills"
      intro="Every status has a colour, an icon and a word. Pills stay still; only a change of status animates."
    >
      <div className="divide-y divide-mist rounded-lg border border-mist bg-surface">
        {PILL_GROUPS.map((g) => (
          <div key={g.label} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center">
            <span className="w-36 shrink-0 text-sm text-slate">{g.label}</span>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <StatusPill key={s} status={s} />
              ))}
            </div>
          </div>
        ))}
        <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center">
          <span className="w-36 shrink-0 text-sm text-slate">Live class</span>
          <LiveIndicator />
        </div>
      </div>
    </GuideSection>
  );
}

/* ── Toasts ───────────────────────────────────────────────────────── */

export function ToastsSection() {
  return (
    <GuideSection
      id="toasts"
      title="Toasts"
      intro="Toasts slide in from the top-right and stack. The message repeats the button's words: “Publish notes” → “Notes published”."
    >
      <div className="flex flex-wrap gap-3 rounded-lg border border-mist bg-surface p-5">
        <Button
          variant="secondary"
          onClick={() =>
            toast.success('Notes published', {
              description: 'Lecture 12 · CSC-301. Students in BSE-5A have been notified.',
            })
          }
        >
          Success
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast.info('CSC-301 starts in 15 minutes', {
              description: 'Software Design and Architecture · 11:00 AM',
            })
          }
        >
          Info
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast.warning('Attendance below 75% in MTH-231', {
              description: 'Linear Algebra · you have attended 17 of 24 classes.',
            })
          }
        >
          Warning
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast.error('Recording could not start', {
              description: 'We retried once. The class is flagged and the admin has been alerted.',
            })
          }
        >
          Error
        </Button>
      </div>
    </GuideSection>
  );
}

/* ── Skeletons ────────────────────────────────────────────────────── */

export function SkeletonsSection() {
  return (
    <GuideSection
      id="skeletons"
      title="Loading"
      intro="Content loads behind skeletons with a soft shimmer, shaped like what's coming. Under reduced motion the shimmer stops."
    >
      <div className="grid gap-4 md:grid-cols-[1fr_1.4fr]">
        <div
          className="rounded-lg border border-mist bg-surface p-5"
          aria-busy
          aria-label="Loading class"
        >
          <div className="skeleton h-4 w-24 rounded-sm" />
          <div className="skeleton mt-3 h-6 w-3/4 rounded-sm" />
          <div className="skeleton mt-2 h-4 w-1/2 rounded-sm" />
          <div className="skeleton mt-6 h-10 w-32 rounded-md" />
        </div>
        <div
          className="rounded-lg border border-mist bg-surface"
          aria-busy
          aria-label="Loading attendance"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 border-b border-mist px-5 py-4 last:border-b-0"
            >
              <div className="skeleton size-8 rounded-full" />
              <div className="flex-1">
                <div className="skeleton h-4 w-40 rounded-sm" />
                <div className="skeleton mt-2 h-3 w-24 rounded-sm" />
              </div>
              <div className="skeleton h-6 w-20 rounded-sm" />
            </div>
          ))}
        </div>
      </div>
    </GuideSection>
  );
}
