import { memo } from "react";
import type { RouteDefinition } from "./types";

const FragmentLayout = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);

export const RouteContent = memo(({ route }: { route: RouteDefinition }) => {
  const Screen = route.screen;
  const Layout = route.layout ?? FragmentLayout;

  return (
    <Layout>
      <Screen />
    </Layout>
  );
});

RouteContent.displayName = "RouteContent";
