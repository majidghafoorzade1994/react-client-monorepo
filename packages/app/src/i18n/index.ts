import type { Resource } from "i18next";
import type { AppI18nConfig, CachedRemoteConfig } from "@repo/config";
import { en } from "./en";

export const defaultLocale = "en";

export const localTranslations: Resource = {
  en,
};

export const localConfig: CachedRemoteConfig = {
  manifestVersion: "local",
  translations: localTranslations,
  translationVersions: {
    en: "local",
  },
  configs: {},
  configVersions: {},
  updatedAt: 0,
};

export const appI18nConfig: AppI18nConfig = {
  defaultLocale,
  localTranslations,
  localConfig,
};

export { en };
