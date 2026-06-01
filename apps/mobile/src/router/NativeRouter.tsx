import { useMemo } from 'react';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  type NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import {
  AppRouterProvider,
  RouteContent,
  type RouteMap,
  type RoutePath,
  type RouteDefinition,
  type RouterActions,
} from '@repo/config';

type NativeRouteName = string;
type NativeRouteParams = Record<NativeRouteName, undefined>;
type NativeRouteMap = Record<RoutePath, NativeRouteName>;

export const NativeRouter = ({ routes }: { routes: RouteMap }) => {
  const Navigation = useMemo(() => {
    const entries = Object.entries(routes) as Array<
      [RoutePath, RouteMap[RoutePath]]
    >;
    const routeNames = createNativeRouteNames(entries.map(([path]) => path));

    const RootStack = createNativeStackNavigator<NativeRouteParams>({
      initialRouteName: entries[0] ? routeNames[entries[0][0]] : undefined,
      screenOptions: {
        headerShown: false,
      },
      screens: Object.fromEntries(
        entries.map(([path, route]) => [
          routeNames[path],
          {
            screen: createNativeRouteScreen(route, routeNames),
            linking: path,
            options: { title: getRouteTitle(path) },
          },
        ]),
      ),
    });

    return createStaticNavigation(RootStack);
  }, [routes]);

  return <Navigation />;
};

const createNativeRouteScreen = (
  route: RouteDefinition,
  routeNames: NativeRouteMap,
) => {
  const NativeRouteScreen = () => (
    <NativeRouteShell route={route} routeNames={routeNames} />
  );

  return NativeRouteScreen;
};

const NativeRouteShell = ({
  route,
  routeNames,
}: {
  route: RouteDefinition;
  routeNames: NativeRouteMap;
}) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<NativeRouteParams>>();

  const router = useMemo<RouterActions>(
    () => ({
      navigate: (path: RoutePath, options) => {
        const routeName = routeNames[path];

        if (!routeName) {
          throw new Error(`No native route is registered for path "${path}".`);
        }

        if (options?.replace) {
          navigation.replace(routeName);
          return;
        }

        navigation.navigate(routeName);
      },
      back: () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        }
      },
    }),
    [navigation, routeNames],
  );

  return (
    <AppRouterProvider value={router}>
      <RouteContent route={route} />
    </AppRouterProvider>
  );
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
