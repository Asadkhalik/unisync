import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { Button } from '@/components/ui/button';
import {
  ButtonsSection,
  ColorsSection,
  InputsSection,
  PillsSection,
  ShapeSection,
  SkeletonsSection,
  ToastsSection,
  TypographySection,
} from './FoundationSections';
import { MotionSection } from './MotionSection';

const TOC = [
  ['colors', 'Colour'],
  ['type', 'Typography'],
  ['shape', 'Shape and depth'],
  ['buttons', 'Buttons'],
  ['inputs', 'Inputs'],
  ['pills', 'Status pills'],
  ['toasts', 'Toasts'],
  ['skeletons', 'Loading'],
  ['motion', 'Motion'],
] as const;

/** /styleguide: the design system on one page, for approval before features are built. */
export function StyleguidePage() {
  return (
    <div className="min-h-dvh bg-porcelain">
      <header className="sticky top-0 z-30 border-b border-mist bg-surface/90 backdrop-blur-sm">
        <div className="flex h-16 items-center gap-3 px-4 sm:px-8">
          <Logo />
          <span className="hidden text-sm text-slate sm:inline">Design system · Multani Blue</span>
          <div className="ml-auto flex items-center gap-1">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">
                <ArrowLeft aria-hidden />
                Sign-in page
              </Link>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="flex gap-10 px-4 py-10 sm:px-8">
        <nav
          aria-label="Style guide sections"
          className="sticky top-26 hidden h-fit w-44 shrink-0 lg:block"
        >
          <ul className="space-y-1 text-sm">
            {TOC.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="block rounded-sm px-2 py-1.5 text-slate transition-colors hover:bg-subtle hover:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <main className="max-w-6xl min-w-0 flex-1">
          <h1 className="text-2xl">Style guide</h1>
          <p className="mt-2 mb-12 max-w-[72ch] text-slate">
            Everything UniSync screens are built from. Use the toggle in the top bar to check each
            part in dark mode.
          </p>
          <ColorsSection />
          <TypographySection />
          <ShapeSection />
          <ButtonsSection />
          <InputsSection />
          <PillsSection />
          <ToastsSection />
          <SkeletonsSection />
          <MotionSection />
        </main>
      </div>
    </div>
  );
}
