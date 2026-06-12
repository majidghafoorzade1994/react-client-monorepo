import { useMemo } from "react";
import {
  Outlet,
  RouterProvider,
  createBrowserRouter,
  useLocation,
  useNavigate,
} from "react-router";
import {
  AppRouterProvider,
  RouteContent,
  type RouteMap,
  type RoutePath,
  type RouterActions,
  type ShellComponent,
} from "@repo/config";

const FragmentShell: ShellComponent = ({ children }) => <>{children}</>;

export const WebRouter = ({
  routes,
  Shell = FragmentShell,
}: {
  routes: RouteMap;
  Shell?: ShellComponent;
}) => {
  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          path: "/",
          element: <WebRouterShell routes={routes} Shell={Shell} />,
          children: Object.entries(routes).map(([path, route]) => ({
            ...(path === "/" ? { index: true } : { path: path.slice(1) }),
            element: <RouteContent route={route} />,
          })),
        },
      ]),
    [routes, Shell],
  );

  return <RouterProvider router={router} />;
};

const WebRouterShell = ({
  routes,
  Shell,
}: {
  routes: RouteMap;
  Shell: ShellComponent;
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname as RoutePath;
  const route = routes[path];

  const router = useMemo<RouterActions>(
    () => ({
      path,
      navigate: (path: RoutePath, options) => {
        navigate(path, { replace: options?.replace });
      },
      back: () => navigate(-1),
    }),
    [navigate, path],
  );

  return (
    <AppRouterProvider value={router}>
      <Shell showBottomNavbar={route?.showBottomNavbar ?? true}>
        <Outlet />
      </Shell>
    </AppRouterProvider>
  );
};
