import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from '@/lib/theme';
import { routes } from '@/App';

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(
    <ThemeProvider>
      <TooltipProvider>
        <RouterProvider router={router} />
      </TooltipProvider>
    </ThemeProvider>,
  );
}

describe('routes', () => {
  it('shows the sign-in page', () => {
    renderAt('/login');
    expect(screen.getByRole('heading', { name: 'Sign in to UniSync' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /continue with google/i })).toBeInTheDocument();
  });

  it.each([
    ['/student', 'Student navigation', 'No classes scheduled yet'],
    ['/teacher', 'Teacher navigation', 'No classes scheduled yet'],
    ['/admin', 'Admin navigation', 'Set up the academic structure'],
  ])('loads the empty %s portal', (path, navLabel, emptyTitle) => {
    renderAt(path);
    expect(screen.getByRole('navigation', { name: navLabel })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: emptyTitle })).toBeInTheDocument();
  });

  it('shows a placeholder for screens built in later steps', () => {
    renderAt('/student/quizzes');
    expect(screen.getByRole('heading', { name: 'Quizzes arrives in Step 9' })).toBeInTheDocument();
  });

  it('shows a not-found page for unknown URLs', () => {
    renderAt('/nowhere');
    expect(screen.getByRole('heading', { name: "This page doesn't exist" })).toBeInTheDocument();
  });
});
