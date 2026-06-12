import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AppI18nProvider } from "@repo/config";
import { AppShell, appI18nConfig, routes } from "@repo/app";
import { WebRouter } from "./router/WebRouter";
import "./global.css";

const remoteConfigUrl = import.meta.env.VITE_REMOTE_CONFIG_URL;
const remoteConfigVersion = import.meta.env.VITE_REMOTE_CONFIG_VERSION;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppI18nProvider
      {...appI18nConfig}
      manifestUrl={remoteConfigUrl}
      manifestVersion={remoteConfigVersion}
    >
      <WebRouter routes={routes} Shell={AppShell} />
    </AppI18nProvider>
  </StrictMode>,
);
