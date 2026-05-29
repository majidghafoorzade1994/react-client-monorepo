import type { ComponentType, ReactNode } from "react";

export type RoutePath = `/${string}`;

export type LayoutComponent = ComponentType<{ children: ReactNode }>;

export type ScreenComponent = ComponentType;

export type RouteDefinition = {
  screen: ScreenComponent;
  layout?: LayoutComponent;
};

export type RouteMap = Record<RoutePath, RouteDefinition>;

export type NavigateOptions = {
  replace?: boolean;
};

export type RouterActions = {
  navigate: (path: RoutePath, options?: NavigateOptions) => void;
  back: () => void;
};
