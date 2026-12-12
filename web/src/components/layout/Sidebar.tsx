import { NavLink } from 'react-router';
import { motion } from 'motion/react';
import { Logo } from '@/components/brand/Logo';
import { PORTALS, navHref, type Role } from '@/config/portals';
import { spring } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface SidebarNavProps {
  role: Role;
  /** Called after a link is chosen (closes the mobile drawer). */
  onNavigate?: () => void;
  /** Distinguishes the desktop and drawer instances so their layoutIds don't collide. */
  instance?: 'rail' | 'drawer';
}

/**
 * Left navigation on the ink background. The active highlight is one shared
 * element that glides between items with a spring (layoutId). It answers the
 * click and shows where you went.
 */
export function SidebarNav({ role, onNavigate, instance = 'rail' }: SidebarNavProps) {
  const portal = PORTALS[role];

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 shrink-0 items-center px-5">
        <Logo onDark />
      </div>

      <p className="px-5 pt-2 pb-2 text-xs font-medium text-sidebar-muted">{portal.label} portal</p>

      <nav aria-label={`${portal.label} navigation`} className="flex-1 overflow-y-auto px-3 pb-4">
        <ul className="space-y-0.5">
          {portal.nav.map((item) => (
            <li key={item.label}>
              <NavLink
                to={navHref(role, item.path)}
                end={item.path === ''}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    'relative flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors duration-150',
                    'focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#6f9be8]',
                    isActive
                      ? 'text-sidebar-foreground'
                      : 'text-sidebar-muted hover:text-sidebar-foreground',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId={`nav-active-${instance}`}
                        transition={spring.layout}
                        className="absolute inset-0 rounded-md bg-sidebar-raised"
                        aria-hidden
                      >
                        <span className="absolute top-2.5 bottom-2.5 left-0 w-[3px] rounded-full bg-[#4cc3be]" />
                      </motion.span>
                    ) : null}
                    <item.icon className="relative size-[18px] shrink-0" aria-hidden />
                    <span className="relative truncate">{item.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-sidebar-border px-5 py-4 text-xs leading-relaxed text-sidebar-muted">
        COMSATS University Islamabad
        <br />
        Sahiwal Campus
      </div>
    </div>
  );
}
