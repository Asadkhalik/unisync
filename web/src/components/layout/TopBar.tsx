import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './ThemeToggle';
import { NotificationBell, type AppNotification } from './NotificationBell';
import { ProfileMenu } from './ProfileMenu';
import type { Role } from '@/config/portals';

interface TopBarProps {
  role: Role;
  title: string;
  notifications: AppNotification[];
  onOpenMenu: () => void;
}

export function TopBar({ role, title, notifications, onOpenMenu }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 border-b border-mist bg-surface/95 px-3 backdrop-blur-sm supports-[backdrop-filter]:bg-surface/85 sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onOpenMenu}
        aria-label="Open navigation"
      >
        <Menu aria-hidden />
      </Button>
      <p className="min-w-0 flex-1 truncate text-base font-bold text-ink">{title}</p>
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <NotificationBell items={notifications} />
        <span className="mx-1 hidden h-6 w-px bg-mist sm:block" aria-hidden />
        <ProfileMenu role={role} />
      </div>
    </header>
  );
}
