import type { RouteMap } from "@repo/config";
import { AppLayout, BareLayout } from "./layouts";
import { walletRoutes } from "./features/wallet/routes";
import { DetailsScreen } from "./screens/DetailsScreen";
import { HomeScreen } from "./screens/HomeScreen";

export const routes = {
  "/": {
    screen: HomeScreen,
    layout: AppLayout,
  },
  "/details": {
    screen: DetailsScreen,
    layout: BareLayout,
  },
  ...walletRoutes,
} satisfies RouteMap;
