import { Link } from 'react-router';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/brand/Logo';
import { TilePattern } from '@/components/brand/TilePattern';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { PORTALS, ROLES } from '@/config/portals';

/** Google "G" mark: brand asset required by Google's sign-in guidelines (not an icon-set icon). */
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="size-[18px]" aria-hidden focusable="false">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/**
 * Sign-in. Signature motion: the Multani tile pattern draws itself line by
 * line once (about 2.4 s, never blocking the button), then stays still.
 * Google OAuth is connected in Step 3.
 */
export function LoginPage() {
  const handleGoogle = () => {
    toast.info("Google sign-in isn't connected yet", {
      description: 'It is added in Step 3. Use the preview links below for now.',
    });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-porcelain lg:flex-row">
      {/* Brand panel */}
      <section className="relative isolate flex min-h-56 flex-col justify-between overflow-hidden bg-sidebar px-6 py-6 text-sidebar-foreground sm:px-10 sm:py-8 lg:min-h-dvh lg:w-[52%] lg:px-14 lg:py-12">
        <TilePattern
          draw
          cols={9}
          rows={11}
          className="absolute inset-0 -z-10 h-full w-full text-[#6f9be8] opacity-[0.2]"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--sidebar)_8%,transparent_60%)]"
          aria-hidden
        />
        <Logo onDark />
        <div className="mt-10 max-w-md">
          <p className="text-xl leading-snug font-bold sm:text-2xl">
            Live classes, attendance and lecture notes, recorded as they happen.
          </p>
          <p className="mt-3 text-sm text-sidebar-muted">
            COMSATS University Islamabad, Sahiwal Campus
          </p>
        </div>
      </section>

      {/* Sign-in panel */}
      <section className="relative flex flex-1 flex-col px-6 py-8 sm:px-10 lg:px-16">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center">
          <div className="w-full max-w-sm py-10">
            <h1 className="text-xl sm:text-2xl">Sign in to UniSync</h1>
            <p className="mt-2 text-slate">
              Use your university Google account. You'll go straight to your own portal.
            </p>

            <Button variant="secondary" size="lg" className="mt-8 w-full" onClick={handleGoogle}>
              <GoogleG />
              Continue with Google
            </Button>

            <p className="mt-5 text-sm text-slate">
              Only accounts registered by your department can sign in. If you can't get in, contact
              your department office.
            </p>

            {import.meta.env.DEV ? (
              <div className="mt-10 rounded-lg border border-dashed border-mist p-4">
                <p className="text-xs font-medium text-slate">Preview (development only)</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ROLES.map((r) => (
                    <Button
                      key={r}
                      asChild
                      variant="ghost"
                      size="sm"
                      className="border border-mist"
                    >
                      <Link to={PORTALS[r].basePath}>{PORTALS[r].label} portal</Link>
                    </Button>
                  ))}
                  <Button asChild variant="ghost" size="sm" className="border border-mist">
                    <Link to="/styleguide">Style guide</Link>
                  </Button>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <p className="text-xs text-slate">Sessions end after 30 minutes without activity.</p>
      </section>
    </div>
  );
}
