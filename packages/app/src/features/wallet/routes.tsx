import type { RouteMap } from "@repo/config";
import { AppLayout } from "../../layouts";
import { WalletPage } from "./pages/WalletPage";

export const walletRoutes = {
  "/wallet": {
    screen: WalletPage,
    layout: AppLayout,
  },
} satisfies RouteMap;
