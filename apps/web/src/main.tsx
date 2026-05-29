import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { routes } from "@repo/app";
import { WebRouter } from "./router/WebRouter";
import "./global.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <WebRouter routes={routes} />
  </StrictMode>,
);
