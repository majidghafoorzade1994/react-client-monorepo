import type { RouteMap } from "@repo/config";
import { AppLayout, BareLayout } from "./layouts";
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
} satisfies RouteMap;
