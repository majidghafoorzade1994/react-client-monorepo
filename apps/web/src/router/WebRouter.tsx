import { useMemo } from "react";
import { RouterProvider, createBrowserRouter, useNavigate } from "react-router";
import {
  AppRouterProvider,
  RouteContent,
  type RouteMap,
  type RoutePath,
  type RouteDefinition,
  type RouterActions,
} from "@repo/config";

export const WebRouter = ({ routes }: { routes: RouteMap }) => {
  const router = useMemo(
    () =>
      createBrowserRouter(
        Object.entries(routes).map(([path, route]) => ({
          path,
          element: <WebRouteShell route={route} />,
        })),
      ),
    [routes],
  );

  return <RouterProvider router={router} />;
};

const WebRouteShell = ({ route }: { route: RouteDefinition }) => {
  const navigate = useNavigate();

  const router = useMemo<RouterActions>(
    () => ({
      navigate: (path: RoutePath, options) => {
        navigate(path, { replace: options?.replace });
      },
      back: () => navigate(-1),
    }),
    [navigate],
  );

  return (
    <AppRouterProvider value={router}>
      <RouteContent route={route} />
    </AppRouterProvider>
  );
};
