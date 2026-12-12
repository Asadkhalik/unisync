import { useEffect, useRef } from 'react';
import { motion, useAnimate } from 'motion/react';
import { Bell, BellOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { swing, variants } from '@/lib/motion';
import { cn } from '@/lib/utils';

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  /** Display time, already formatted in PKT, e.g. "10:45 AM". */
  time: string;
  read: boolean;
}

interface NotificationBellProps {
  items: AppNotification[];
  className?: string;
}

/**
 * Bell with unread badge. Swings once each time the unread count goes UP
 * (a new notification arrived), never on first render. Real-time delivery
 * through Socket.IO is wired in Step 5.
 */
export function NotificationBell({ items, className }: NotificationBellProps) {
  const unread = items.filter((n) => !n.read).length;
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const prevUnread = useRef(unread);

  useEffect(() => {
    if (unread > prevUnread.current && scope.current) {
      void animate(scope.current, { rotate: swing.rotate }, swing.transition);
    }
    prevUnread.current = unread;
  }, [unread, animate, scope]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn('relative', className)}
          aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
        >
          <span ref={scope} className="inline-flex origin-[50%_10%]">
            <Bell aria-hidden />
          </span>
          {unread > 0 ? (
            <motion.span
              key={unread}
              variants={variants.pop}
              initial="hidden"
              animate="visible"
              className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] leading-none font-bold text-danger-foreground tabular-nums"
            >
              {unread > 9 ? '9+' : unread}
            </motion.span>
          ) : null}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-[min(22rem,calc(100vw-2rem))] p-0"
      >
        <DropdownMenuLabel className="px-4 py-3 text-sm font-bold text-ink">
          Notifications
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="mx-0 my-0" />
        {items.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-8 text-center">
            <BellOff className="size-5 text-slate" aria-hidden />
            <p className="mt-3 text-sm font-medium text-ink">You're all caught up</p>
            <p className="mt-1 text-sm text-slate">
              Class reminders, published notes and quiz results will show up here.
            </p>
          </div>
        ) : (
          <ul className="max-h-96 overflow-y-auto py-1">
            {items.map((n) => (
              <li key={n.id} className="flex gap-3 px-4 py-3 hover:bg-subtle">
                <span
                  className={cn(
                    'mt-1.5 size-2 shrink-0 rounded-full',
                    n.read ? 'bg-transparent' : 'bg-cobalt',
                  )}
                  aria-hidden
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink">{n.title}</p>
                  <p className="mt-0.5 text-sm text-slate">{n.body}</p>
                  <p className="mt-1 text-xs text-slate tabular-nums">{n.time}</p>
                </div>
                {!n.read ? <span className="sr-only">Unread</span> : null}
              </li>
            ))}
          </ul>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
