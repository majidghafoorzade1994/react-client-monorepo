import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  StackActions,
  createStaticNavigation,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  AppRouterProvider,
  RouteContent,
  type RouteMap,
  type RoutePath,
  type RouteDefinition,
  type RouterActions,
  type ShellComponent,
} from '@repo/config';

type NativeRouteName = string;
type NativeRouteParams = Record<NativeRouteName, undefined>;
type NativeRouteMap = Record<RoutePath, NativeRouteName>;
type NativeRouteNameMap = Record<NativeRouteName, RoutePath>;

const FragmentShell: ShellComponent = ({ children }) => <>{children}</>;

export const NativeRouter = ({
  routes,
  Shell = FragmentShell,
}: {
  routes: RouteMap;
  Shell?: ShellComponent;
}) => {
  const entries = useMemo(
    () =>
      Object.entries(routes) as Array<[RoutePath, RouteMap[RoutePath]]>,
    [routes],
  );
  const routeNames = useMemo(
    () => createNativeRouteNames(entries.map(([path]) => path)),
    [entries],
  );
  const routeNameToPath = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(routeNames).map(([path, routeName]) => [
          routeName,
          path,
        ]),
      ) as NativeRouteNameMap,
    [routeNames],
  );
  const navigationRef = useNavigationContainerRef<NativeRouteParams>();
  const [path, setPath] = useState<RoutePath>(() => entries[0]?.[0] ?? '/');

  const Navigation = useMemo(() => {
    const RootStack = createNativeStackNavigator<NativeRouteParams>({
      initialRouteName: entries[0] ? routeNames[entries[0][0]] : undefined,
      screenOptions: {
        headerShown: false,
      },
      screens: Object.fromEntries(
        entries.map(([path, route]) => [
          routeNames[path],
          {
            screen: createNativeRouteScreen(route),
            linking: path,
            options: { title: getRouteTitle(path) },
          },
        ]),
      ),
    });

    return createStaticNavigation(RootStack);
  }, [entries, routeNames]);

  useEffect(() => {
    if (!routes[path]) {
      setPath(entries[0]?.[0] ?? '/');
    }
  }, [entries, path, routes]);

  const syncPath = useCallback(() => {
    const routeName = navigationRef.getCurrentRoute()?.name;
    const nextPath = routeName ? routeNameToPath[routeName] : undefined;

    if (nextPath) {
      setPath(nextPath);
    }
  }, [navigationRef, routeNameToPath]);

  const router = useMemo<RouterActions>(
    () => ({
      path,
      navigate: (path: RoutePath, options) => {
        const routeName = routeNames[path];

        if (!routeName) {
          throw new Error(`No native route is registered for path "${path}".`);
        }

        if (!navigationRef.isReady()) {
          return;
        }

        if (options?.replace) {
          navigationRef.dispatch(StackActions.replace(routeName));
          return;
        }

        navigationRef.navigate(routeName);
      },
      back: () => {
        if (navigationRef.isReady() && navigationRef.canGoBack()) {
          navigationRef.goBack();
        }
      },
    }),
    [navigationRef, path, routeNames],
  );

  const route = routes[path];

  return (
    <AppRouterProvider value={router}>
      <Shell showBottomNavbar={route?.showBottomNavbar ?? true}>
        <Navigation
          ref={navigationRef}
          onReady={syncPath}
          onStateChange={syncPath}
        />
      </Shell>
    </AppRouterProvider>
  );
};

const createNativeRouteScreen = (route: RouteDefinition) => {
  const NativeRouteScreen = () => (
    <RouteContent route={route} />
  );

  return NativeRouteScreen;
};

const createNativeRouteNames = (paths: RoutePath[]) => {
  const routeNames = {} as NativeRouteMap;
  const usedRouteNames = new Set<NativeRouteName>();

  for (const path of paths) {
    const baseName = getRouteTitle(path).replace(/\s+/g, '') || 'Screen';
    let routeName = baseName;
    let index = 2;

    while (usedRouteNames.has(routeName)) {
      routeName = `${baseName}${index}`;
      index += 1;
    }

    usedRouteNames.add(routeName);
    routeNames[path] = routeName;
  }

  return routeNames;
};

const getRouteTitle = (path: RoutePath) => {
  if (path === '/') {
    return 'Home';
  }

  return path
    .slice(1)
    .split('/')
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};
