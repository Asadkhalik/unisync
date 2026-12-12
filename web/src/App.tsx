import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from 'react-router';
import { PortalLayout } from '@/components/layout/PortalLayout';
import { LoginPage } from '@/pages/LoginPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PortalHome } from '@/pages/portal/PortalHome';
import { PlaceholderPage } from '@/pages/portal/PlaceholderPage';
import { PORTALS, ROLES } from '@/config/portals';

/**
 * Routes. In Step 3 the portal routes get an auth guard so each role can
 * only open its own portal; for now they are open for design review.
 */
const portalRoutes: RouteObject[] = ROLES.map((role) => ({
  path: PORTALS[role].basePath,
  element: <PortalLayout role={role} />,
  children: [
    { index: true, element: <PortalHome role={role} /> },
    ...PORTALS[role].nav
      .filter((item) => item.path !== '')
      .map((item) => ({ path: item.path, element: <PlaceholderPage role={role} item={item} /> })),
  ],
}));

export const routes: RouteObject[] = [
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <LoginPage /> },
  {
    path: '/styleguide',
    // Design-review page: loaded on demand so it never weighs down the portals.
    lazy: () =>
      import('@/pages/styleguide/StyleguidePage').then((m) => ({ Component: m.StyleguidePage })),
  },
  ...portalRoutes,
  { path: '*', element: <NotFoundPage /> },
];

const router = createBrowserRouter(routes);

export function App() {
  return <RouterProvider router={router} />;
}
