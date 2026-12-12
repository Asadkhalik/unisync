import { Link, useNavigate } from 'react-router';
import { ChevronDown, LogOut, Palette, Repeat } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { PORTALS, ROLES, type Role } from '@/config/portals';

export function ProfileMenu({ role }: { role: Role }) {
  const { user } = PORTALS[role];
  const navigate = useNavigate();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2.5 rounded-md py-1 pr-1.5 pl-1 text-left transition-colors duration-150 hover:bg-subtle sm:pr-2.5">
        <Avatar className="size-8">
          <AvatarFallback className="bg-cobalt text-xs font-bold text-cobalt-foreground">
            {user.initials}
          </AvatarFallback>
        </Avatar>
        <span className="hidden min-w-0 sm:block">
          <span className="block truncate text-sm leading-tight font-medium text-ink">
            {user.name}
          </span>
          <span className="block truncate text-xs leading-tight text-slate">
            {PORTALS[role].label}
          </span>
        </span>
        <ChevronDown className="hidden size-4 text-slate sm:block" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-64">
        <DropdownMenuLabel className="px-2 py-2">
          <p className="text-sm font-bold text-ink">{user.name}</p>
          <p className="truncate text-xs font-normal text-slate">{user.detail}</p>
          <p className="truncate text-xs font-normal text-slate">{user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {import.meta.env.DEV ? (
          <>
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs font-medium text-slate">
                Preview (development only)
              </DropdownMenuLabel>
              {ROLES.filter((r) => r !== role).map((r) => (
                <DropdownMenuItem key={r} asChild>
                  <Link to={PORTALS[r].basePath}>
                    <Repeat aria-hidden />
                    Open {PORTALS[r].label.toLowerCase()} portal
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem asChild>
                <Link to="/styleguide">
                  <Palette aria-hidden />
                  Style guide
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
          </>
        ) : null}
        <DropdownMenuItem onSelect={() => navigate('/login')}>
          <LogOut aria-hidden />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
