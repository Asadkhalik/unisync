import { Link } from 'react-router';
import { Construction } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/common/EmptyState';
import { navHref, type NavItem, type Role } from '@/config/portals';

/** Stand-in for screens built in later steps. Says what will appear and when. */
export function PlaceholderPage({ role, item }: { role: Role; item: NavItem }) {
  return (
    <div>
      <h1 className="text-xl sm:text-2xl">{item.label}</h1>
      <EmptyState
        className="mt-8"
        icon={item.icon ?? Construction}
        title={`${item.label} arrives in Step ${item.step}`}
        description={item.description}
        actions={
          <Button asChild variant="secondary">
            <Link to={navHref(role, '')}>Back to dashboard</Link>
          </Button>
        }
      />
    </div>
  );
}
