import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useAnimate, useReducedMotion } from 'motion/react';
import { Check, Hand, RotateCcw, ShieldAlert, Shuffle, Video, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusPill, type StatusKind } from '@/components/status/StatusPill';
import { LiveIndicator } from '@/components/status/LiveIndicator';
import { CountUp } from '@/components/common/CountUp';
import { TilePattern } from '@/components/brand/TilePattern';
import { NotificationBell, type AppNotification } from '@/components/layout/NotificationBell';
import { shake, spring, transition, variants } from '@/lib/motion';
import { PKT_TIME_ZONE } from '@/lib/time';
import { cn } from '@/lib/utils';
import { GuideSection, DemoPanel } from './parts';

const pktTime = (withSeconds = false) =>
  new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: withSeconds ? '2-digit' : undefined,
    timeZone: PKT_TIME_ZONE,
  }).format(new Date());

function ReplayButton({ onClick, label = 'Replay' }: { onClick: () => void; label?: string }) {
  return (
    <Button size="sm" variant="ghost" onClick={onClick} className="-my-1 shrink-0">
      <RotateCcw aria-hidden />
      {label}
    </Button>
  );
}

/* 1. Micro: "Answer saved" tick fades in and out */
function AnswerSavedDemo() {
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const timer = useRef<number>(undefined);
  const save = () => {
    setSavedAt(pktTime(true));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSavedAt(null), 1800);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <DemoPanel title="Answer saved" spec="Micro · 160 ms fade in, hold, fade out">
      <p className="text-sm text-ink">Q4. Which layer may call the data access layer directly?</p>
      <div className="mt-4 flex h-10 items-center gap-4">
        <Button size="sm" variant="secondary" onClick={save}>
          Select option B
        </Button>
        <AnimatePresence>
          {savedAt ? (
            <motion.span
              key="saved"
              variants={variants.fade}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="inline-flex items-center gap-1.5 text-sm text-success-text tabular-nums"
              role="status"
            >
              <Check className="size-4" aria-hidden />
              Answer saved {savedAt}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
    </DemoPanel>
  );
}

/* 2. Panel rise */
function PanelDemo() {
  const [open, setOpen] = useState(false);
  return (
    <DemoPanel title="Panels and dialogs" spec="Panel · 300 ms · ease (0.22, 1, 0.36, 1)">
      <Button size="sm" variant="secondary" onClick={() => setOpen((o) => !o)}>
        {open ? 'Close details' : 'Open details'}
      </Button>
      <AnimatePresence>
        {open ? (
          <motion.div
            variants={variants.rise}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="mt-4 rounded-lg border border-mist bg-raised p-4 shadow-float"
          >
            <p className="text-sm font-bold text-ink">Lecture 12 · Layered architecture</p>
            <p className="mt-1 text-sm text-slate">
              Thursday 11:00 AM – 12:15 PM · Room link opens 15 minutes early
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </DemoPanel>
  );
}

/* 3. Spring layout: list reorders */
const ROWS: { name: string; reg: string; status: StatusKind; minutes: number }[] = [
  { name: 'Hamza Tariq', reg: 'FA22-BSE-012', status: 'present', minutes: 74 },
  { name: 'Zainab Javed', reg: 'FA22-BSE-027', status: 'late', minutes: 61 },
  { name: 'Muhammad Usman', reg: 'FA22-BSE-033', status: 'absent', minutes: 18 },
  { name: 'Ayesha Siddiqui', reg: 'FA22-BSE-041', status: 'present', minutes: 75 },
];
const CYCLE: StatusKind[] = ['present', 'late', 'absent'];

function LayoutDemo() {
  const [rows, setRows] = useState(ROWS);
  const shuffle = () => setRows((r) => [...r].sort(() => Math.random() - 0.5));
  const cycle = (reg: string) =>
    setRows((r) =>
      r.map((row) =>
        row.reg === reg
          ? { ...row, status: CYCLE[(CYCLE.indexOf(row.status) + 1) % CYCLE.length]! }
          : row,
      ),
    );

  return (
    <DemoPanel
      title="Lists and status changes"
      spec="Layout · spring (stiffness 300, damping 30)"
      action={
        <Button size="sm" variant="ghost" onClick={shuffle} className="-my-1">
          <Shuffle aria-hidden />
          Sort
        </Button>
      }
    >
      <LayoutGroup>
        <ul className="divide-y divide-mist">
          {rows.map((row) => (
            <motion.li
              layout
              transition={spring.layout}
              key={row.reg}
              className="flex items-center gap-3 bg-surface py-2.5"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink">{row.name}</p>
                <p className="text-xs text-slate tabular-nums">
                  {row.reg} · {row.minutes} min
                </p>
              </div>
              <button
                type="button"
                onClick={() => cycle(row.reg)}
                className="rounded-sm"
                aria-label={`Change status for ${row.name}`}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={row.status}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={transition.short}
                    className="inline-block"
                  >
                    <StatusPill status={row.status} />
                  </motion.span>
                </AnimatePresence>
              </button>
            </motion.li>
          ))}
        </ul>
      </LayoutGroup>
      <p className="mt-3 text-xs text-slate">Click a pill to change status.</p>
    </DemoPanel>
  );
}

/* 4. Pop: raised hands */
const HANDS = ['Bilal Ahmed', 'Fatima Noor', 'Hassan Raza', 'Mahnoor Iqbal'];
function PopDemo() {
  const [hands, setHands] = useState<string[]>([]);
  const raise = () => setHands((h) => (h.length >= HANDS.length ? [] : [...h, HANDS[h.length]!]));
  return (
    <DemoPanel title="Raised hands" spec="Pop · spring (420 / 24)">
      <Button size="sm" variant="secondary" onClick={raise}>
        <Hand aria-hidden />
        {hands.length >= HANDS.length ? 'Lower all hands' : 'Raise a hand'}
      </Button>
      <ul className="mt-4 flex min-h-8 flex-wrap gap-2">
        <AnimatePresence>
          {hands.map((h) => (
            <motion.li
              key={h}
              layout
              variants={variants.pop}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-mist bg-porcelain px-2.5 text-sm text-ink"
            >
              <Hand className="size-3.5 text-warning-text" aria-hidden />
              {h}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </DemoPanel>
  );
}

/* 5. Join button goes live */
function JoinLiveDemo() {
  const [live, setLive] = useState(false);
  return (
    <DemoPanel
      title="Class goes live"
      spec="Dashboard signature · pulse ring 1.8 s · breathing dot 2.4 s"
      action={
        <ReplayButton label={live ? 'Reset' : 'Go live'} onClick={() => setLive((l) => !l)} />
      }
    >
      <div className="rounded-lg border border-mist p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-medium text-slate">CSC-301 · BSE-5A</p>
          <AnimatePresence mode="wait" initial={false}>
            {live ? (
              <motion.span
                key="live"
                variants={variants.fade}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <LiveIndicator />
              </motion.span>
            ) : (
              <motion.span
                key="soon"
                variants={variants.fade}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="text-xs text-slate tabular-nums"
              >
                Starts 11:00 AM
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-1 font-bold text-ink">Software Design and Architecture</p>
        <p className="text-sm text-slate">Dr. Farhan Aslam</p>
        <div className="relative mt-4 inline-flex">
          {live ? (
            <span
              className="pointer-events-none absolute inset-0 rounded-md border-2 border-cobalt motion-safe:animate-pulse-ring"
              aria-hidden
            />
          ) : null}
          <Button disabled={!live}>
            <Video aria-hidden />
            Join class
          </Button>
        </div>
      </div>
    </DemoPanel>
  );
}

/* 6. Strike warning: slides down, one shake, a dot fills */
const STRIKE_REASONS = [
  'You looked away from the screen for more than 5 seconds.',
  'You left full screen. Return to full screen to continue.',
  'More than one face was detected.',
];
function StrikeDemo() {
  const [strikes, setStrikes] = useState(0);
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (strikes > 0 && scope.current && !reduce) {
      void animate(scope.current, { x: shake.x }, { ...shake.transition, delay: 0.25 });
    }
  }, [strikes, animate, scope, reduce]);

  const final = strikes >= 3;
  return (
    <DemoPanel
      title="Strike warning"
      spec="Lockdown signature · slide down 300 ms + one 360 ms shake"
      action={
        <ReplayButton
          label={final ? 'Reset' : 'Add strike'}
          onClick={() => setStrikes((s) => (s >= 3 ? 0 : s + 1))}
        />
      }
    >
      <div className="flex items-center gap-2" aria-label={`Strike ${strikes} of 3`}>
        {[1, 2, 3].map((n) => (
          <span key={n} className="relative size-3 rounded-full border-2 border-control-border">
            <motion.span
              initial={false}
              animate={{ scale: strikes >= n ? 1 : 0, opacity: strikes >= n ? 1 : 0 }}
              transition={spring.pop}
              className={cn(
                'absolute -inset-0.5 rounded-full',
                n === 3 ? 'bg-danger' : 'bg-warning',
              )}
            />
          </span>
        ))}
        <span className="ml-1 text-sm text-slate tabular-nums">Strike {strikes} of 3</span>
      </div>
      <div className="mt-3 min-h-24 overflow-hidden">
        <AnimatePresence mode="wait">
          {strikes > 0 ? (
            <motion.div
              key={strikes}
              variants={variants.slideDown}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div
                ref={scope}
                role="alert"
                className={cn(
                  'flex gap-3 rounded-lg border p-3',
                  final ? 'border-danger/30 bg-danger/10' : 'border-warning/35 bg-warning/12',
                )}
              >
                <ShieldAlert
                  className={cn(
                    'mt-0.5 size-5 shrink-0',
                    final ? 'text-danger-text' : 'text-warning-text',
                  )}
                  aria-hidden
                />
                <div>
                  <p
                    className={cn(
                      'text-sm font-bold',
                      final ? 'text-danger-text' : 'text-warning-text',
                    )}
                  >
                    {final ? 'Quiz submitted automatically' : `Strike ${strikes} of 3`}
                  </p>
                  <p className="text-sm text-ink">
                    {final
                      ? 'This was your third strike. Your answers were saved and your teacher has been alerted.'
                      : STRIKE_REASONS[strikes - 1]}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </DemoPanel>
  );
}

/* 7. Quiz timer colours */
const TIMER_STATES = [
  { time: '24:10', cls: 'text-ink', note: 'More than 5 minutes left' },
  { time: '04:59', cls: 'text-warning-text', note: 'Last 5 minutes: saffron' },
  { time: '00:42', cls: 'text-danger-text', note: 'Last minute: brick' },
];
function TimerDemo() {
  const [i, setI] = useState(0);
  const s = TIMER_STATES[i]!;
  return (
    <DemoPanel
      title="Quiz timer"
      spec="Colour shift · 200 ms · no movement during exams"
      action={
        <ReplayButton label="Next" onClick={() => setI((n) => (n + 1) % TIMER_STATES.length)} />
      }
    >
      <p className={cn('text-2xl font-bold tabular-nums transition-colors duration-200', s.cls)}>
        {s.time}
      </p>
      <p className="mt-1 text-sm text-slate">{s.note}</p>
    </DemoPanel>
  );
}

/* 8. Bell swing */
function BellDemo() {
  const [items, setItems] = useState<AppNotification[]>([]);
  const add = () =>
    setItems((list) => [
      {
        id: String(Date.now()),
        title: 'Notes published for CSC-301',
        body: 'Lecture 12: Layered architecture is ready to read.',
        time: pktTime(),
        read: false,
      },
      ...list,
    ]);
  return (
    <DemoPanel
      title="New notification"
      spec="Bell swings once · 500 ms · badge pops"
      action={<ReplayButton label="Notify" onClick={add} />}
    >
      <div className="flex items-center gap-3">
        <NotificationBell items={items} className="border border-mist" />
        <span className="text-sm text-slate">
          {items.length ? 'Open the bell to see them.' : 'Press Notify to send one.'}
        </span>
      </div>
    </DemoPanel>
  );
}

/* 9. Count-up */
function CountDemo() {
  const [run, setRun] = useState(0);
  const stats = [
    { label: 'Present', value: 41, cls: 'text-success-text' },
    { label: 'Late', value: 6, cls: 'text-warning-text' },
    { label: 'Absent', value: 5, cls: 'text-danger-text' },
  ];
  return (
    <DemoPanel
      title="Summary numbers"
      spec="Attendance signature · count up once · 800 ms"
      action={<ReplayButton onClick={() => setRun((r) => r + 1)} />}
    >
      <div className="grid grid-cols-3 gap-3" key={run}>
        {stats.map((s) => (
          <div key={s.label}>
            <CountUp value={s.value} className={cn('text-2xl font-bold', s.cls)} />
            <p className="text-sm text-slate">{s.label}</p>
          </div>
        ))}
      </div>
    </DemoPanel>
  );
}

/* 10. Regenerate: shimmer, then cross-fade */
const VERSIONS = [
  'A layered architecture splits the system into presentation, business and data layers. Each layer talks only to the one directly below it.',
  'The teacher compared layers to floors of a building: requests go down one floor at a time, which keeps changes in one layer from breaking the others.',
];
function RegenerateDemo() {
  const [v, setV] = useState(0);
  const [busy, setBusy] = useState(false);
  const regenerate = () => {
    setBusy(true);
    window.setTimeout(() => {
      setV((n) => (n + 1) % VERSIONS.length);
      setBusy(false);
    }, 1200);
  };
  return (
    <DemoPanel
      title="Regenerate a section"
      spec="AI notes signature · shimmer, then 200 ms cross-fade"
    >
      <div className="relative min-h-20">
        <AnimatePresence mode="wait" initial={false}>
          {busy ? (
            <motion.div
              key="loading"
              variants={variants.fade}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-2 pt-1"
              aria-busy
            >
              <div className="skeleton h-4 w-full rounded-sm" />
              <div className="skeleton h-4 w-11/12 rounded-sm" />
              <div className="skeleton h-4 w-2/3 rounded-sm" />
            </motion.div>
          ) : (
            <motion.p
              key={v}
              variants={variants.fade}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="text-sm text-ink"
            >
              {VERSIONS[v]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <Button size="sm" variant="ai" className="mt-3" loading={busy} onClick={regenerate}>
        Regenerate section
      </Button>
    </DemoPanel>
  );
}

/* 11. Shared transition (layoutId) */
function SharedTransitionDemo() {
  const [open, setOpen] = useState(false);
  return (
    <DemoPanel title="Card opens into a page" spec="Shared layout (layoutId) · spring 300 / 30">
      <div className="relative min-h-40">
        <AnimatePresence initial={false}>
          {!open ? (
            <motion.button
              key="card"
              layoutId="sg-class"
              transition={spring.layout}
              onClick={() => setOpen(true)}
              className="w-56 rounded-lg border border-mist bg-surface p-3 text-left hover:border-control-border"
            >
              <motion.p layout="position" className="text-xs text-slate">
                CSC-301 · Thu 11:00 AM
              </motion.p>
              <motion.p layout="position" className="text-sm font-bold text-ink">
                Lecture 12
              </motion.p>
            </motion.button>
          ) : (
            <motion.div
              key="page"
              layoutId="sg-class"
              transition={spring.layout}
              className="absolute inset-0 rounded-lg border border-mist bg-raised p-4 shadow-float"
            >
              <div className="flex items-start justify-between">
                <div>
                  <motion.p layout="position" className="text-xs text-slate">
                    CSC-301 · Thu 11:00 AM
                  </motion.p>
                  <motion.p layout="position" className="text-lg font-bold text-ink">
                    Lecture 12
                  </motion.p>
                </div>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                >
                  <X aria-hidden />
                </Button>
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.15 } }}
                className="mt-2 text-sm text-slate"
              >
                Layered architecture. Recording, attendance and notes appear here after class.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DemoPanel>
  );
}

/* 12. Tile pattern draws itself */
function TileDemo() {
  const [run, setRun] = useState(0);
  return (
    <DemoPanel
      title="Tile pattern"
      spec="Login signature · draws once, about 2.4 s, then still"
      action={<ReplayButton onClick={() => setRun((r) => r + 1)} />}
    >
      <div className="overflow-hidden rounded-md bg-sidebar">
        <TilePattern
          key={run}
          draw
          cols={6}
          rows={2}
          className="h-28 w-full text-[#6f9be8] opacity-40"
        />
      </div>
    </DemoPanel>
  );
}

export function MotionSection() {
  const reduce = useReducedMotion();
  return (
    <GuideSection
      id="motion"
      title="Motion"
      intro={
        <>
          Motion answers an action: pressing, opening, saving, confirming, a change of status. Only
          transform and opacity animate. Your device currently has reduced motion{' '}
          <strong className="font-medium text-ink">{reduce ? 'on' : 'off'}</strong>
          {reduce
            ? ', so movement is replaced by fades.'
            : '. Turn it on in your OS settings to see the fallbacks.'}
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <AnswerSavedDemo />
        <PanelDemo />
        <LayoutDemo />
        <PopDemo />
        <JoinLiveDemo />
        <StrikeDemo />
        <TimerDemo />
        <BellDemo />
        <CountDemo />
        <RegenerateDemo />
        <SharedTransitionDemo />
        <TileDemo />
      </div>
    </GuideSection>
  );
}
