import { createContext, useContext, type ReactNode } from "react";
import type { RouterActions } from "./types";

const RouterContext = createContext<RouterActions | null>(null);

export const AppRouterProvider = ({
  children,
  value,
}: {
  children: ReactNode;
  value: RouterActions;
}) => {
  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
};

export const useAppRouter = () => {
  const router = useContext(RouterContext);

  if (!router) {
    throw new Error("useAppRouter must be used inside AppRouterProvider.");
  }

  return router;
};
