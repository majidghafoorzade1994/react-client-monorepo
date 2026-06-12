import type { ComponentType, ReactNode } from "react";

export type RoutePath = `/${string}`;

export type LayoutComponent = ComponentType<{ children: ReactNode }>;

export type ShellComponent = ComponentType<{
  children: ReactNode;
  showBottomNavbar?: boolean;
}>;

export type ScreenComponent = ComponentType;

export type RouteDefinition = {
  screen: ScreenComponent;
  layout?: LayoutComponent;
  showBottomNavbar?: boolean;
};

export type RouteMap = Record<RoutePath, RouteDefinition>;

export type NavigateOptions = {
  replace?: boolean;
};

export type RouterActions = {
  path: RoutePath;
  navigate: (path: RoutePath, options?: NavigateOptions) => void;
  back: () => void;
};
