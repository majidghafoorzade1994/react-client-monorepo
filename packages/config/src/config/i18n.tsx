import { useEffect, useMemo } from "react";
import i18next from "i18next";
import { initReactI18next, I18nextProvider } from "react-i18next";
import type { PropsWithChildren } from "react";
import type { i18n as I18nInstance, Resource } from "i18next";
import { createRemoteConfigClient } from "./remoteConfig";
import type {
  CachedRemoteConfig,
  RemoteConfigClientOptions,
} from "./types";

export type AppI18nConfig = {
  defaultLocale: string;
  localTranslations: Resource;
  localConfig: CachedRemoteConfig;
};

type I18nProviderProps = PropsWithChildren<
  RemoteConfigClientOptions & AppI18nConfig
>;

export const createAppI18n = ({
  defaultLocale,
  localTranslations,
}: Pick<AppI18nConfig, "defaultLocale" | "localTranslations">) => {
  const instance = i18next.createInstance();

  void instance.use(initReactI18next).init({
    compatibilityJSON: "v4",
    fallbackLng: defaultLocale,
    lng: defaultLocale,
    interpolation: {
      escapeValue: false,
    },
    resources: localTranslations,
  });

  return instance;
};

export const AppI18nProvider = ({
  children,
  manifestUrl,
  manifestVersion,
  fetcher,
  defaultLocale,
  localTranslations,
  localConfig,
}: I18nProviderProps) => {
  const i18n = useMemo(
    () => createAppI18n({ defaultLocale, localTranslations }),
    [defaultLocale, localTranslations],
  );
  const remoteConfig = useMemo(
    () => createRemoteConfigClient({ localConfig, localTranslations }),
    [localConfig, localTranslations],
  );

  useEffect(() => {
    let isMounted = true;

    const syncTranslations = async () => {
      const snapshot = await remoteConfig.getRemoteConfigSnapshot();
      applyTranslations(i18n, snapshot.cache, defaultLocale);

      if (!isMounted) {
        return;
      }

      const cache = await remoteConfig.syncRemoteConfig({
        manifestUrl,
        manifestVersion,
        fetcher,
      });

      applyTranslations(i18n, cache, defaultLocale);
    };

    void syncTranslations().catch((error) => {
      console.warn("Remote config sync failed", error);
    });

    return () => {
      isMounted = false;
    };
  }, [defaultLocale, fetcher, i18n, manifestUrl, manifestVersion, remoteConfig]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};

export const applyTranslations = (
  i18n: I18nInstance,
  cache: CachedRemoteConfig | undefined,
  defaultLocale: string,
) => {
  if (!cache) {
    return;
  }

  Object.entries(cache.translations).forEach(([locale, resource]) => {
    const namespace = resource.translation;

    if (!namespace) {
      return;
    }

    i18n.addResourceBundle(locale, "translation", namespace, true, true);
  });

  void i18n.changeLanguage(i18n.language || defaultLocale);
};
