import { Link } from 'react-router';
import { Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/common/EmptyState';

export function NotFoundPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-porcelain p-4">
      <EmptyState
        className="w-full max-w-lg"
        icon={Compass}
        title="This page doesn't exist"
        description="The link may be old or mistyped. Go back to the sign-in page to reach your portal."
        actions={
          <Button asChild>
            <Link to="/login">Go to sign in</Link>
          </Button>
        }
      />
    </main>
  );
}
