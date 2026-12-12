import { useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet';
import { SidebarNav } from './Sidebar';
import { TopBar } from './TopBar';
import { PORTALS, type Role } from '@/config/portals';

/** Resolve the nav item for the current URL (deepest match wins). */
function useActiveNavLabel(role: Role): string {
  const { pathname } = useLocation();
  const portal = PORTALS[role];
  const rest = pathname.replace(portal.basePath, '').replace(/^\/+/, '').split('/')[0] ?? '';
  return portal.nav.find((n) => n.path === rest)?.label ?? 'Dashboard';
}

/**
 * Shared shell for all three portals (SRS layout): ink left navigation, top
 * bar with notifications, theme toggle and profile, and the main content area.
 * Below 1024 px the navigation moves into a drawer (300 ms slide).
 */
export function PortalLayout({ role }: { role: Role }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const title = useActiveNavLabel(role);

  return (
    <div className="flex min-h-dvh bg-porcelain">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:shadow-float"
      >
        Skip to content
      </a>

      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 lg:block">
        <SidebarNav role={role} />
      </aside>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="left"
          className="w-72 max-w-[85vw] border-r-0 p-0"
          showCloseButton={false}
        >
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">
            {PORTALS[role].label} portal sections
          </SheetDescription>
          <SidebarNav role={role} instance="drawer" onNavigate={() => setMenuOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar role={role} title={title} notifications={[]} onOpenMenu={() => setMenuOpen(true)} />
        <main id="main" className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="w-full max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
