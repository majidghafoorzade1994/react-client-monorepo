import type { Resource } from "i18next";
import { configStorage } from "./storage";
import type { AppConfigStorage } from "./storage";
import type {
  CachedRemoteConfig,
  RemoteConfigClientOptions,
  RemoteConfigFile,
  RemoteConfigManifest,
  RemoteConfigSnapshot,
} from "./types";

const cacheKey = "remote-config-cache:v1";

type RemoteConfigClientConfig = {
  localConfig: CachedRemoteConfig;
  localTranslations: Resource;
  storage?: AppConfigStorage;
};

export const createRemoteConfigClient = ({
  localConfig,
  localTranslations,
  storage = configStorage,
}: RemoteConfigClientConfig) => {
  const mergeTranslations = (cachedTranslations: Resource = {}) => ({
    ...localTranslations,
    ...cachedTranslations,
  });

  const parseCache = async (
    value: string | undefined,
  ): Promise<CachedRemoteConfig | undefined> => {
    if (!value) {
      return undefined;
    }

    try {
      return JSON.parse(value) as CachedRemoteConfig;
    } catch {
      await storage.delete(cacheKey);
      return undefined;
    }
  };

  const writeCache = async (cache: CachedRemoteConfig) => {
    await storage.set(cacheKey, JSON.stringify(cache));
  };

  const getRemoteConfigSnapshot =
    async (): Promise<RemoteConfigSnapshot> => {
      const cached = await parseCache(await storage.getString(cacheKey));

      if (!cached) {
        return {
          cache: localConfig,
          source: "local",
        };
      }

      return {
        cache: {
          ...cached,
          translations: mergeTranslations(cached.translations),
          configs: cached.configs ?? {},
          configVersions: cached.configVersions ?? {},
        },
        source: "cache",
      };
    };

  const syncRemoteConfig = async ({
    manifestUrl,
    manifestVersion,
    fetcher = fetch,
  }: RemoteConfigClientOptions): Promise<CachedRemoteConfig | undefined> => {
    if (!manifestUrl) {
      return undefined;
    }

    const snapshot = await getRemoteConfigSnapshot();
    const manifestQueryVersion =
      manifestVersion ??
      snapshot.cache.manifestVersion ??
      localConfig.manifestVersion;
    const manifest = await fetchJson<RemoteConfigManifest>(
      appendVersionParam(manifestUrl, manifestQueryVersion),
      fetcher,
    );

    const nextCache: CachedRemoteConfig = {
      ...snapshot.cache,
      manifestVersion: manifest.version,
      translations: { ...snapshot.cache.translations },
      translationVersions: { ...snapshot.cache.translationVersions },
      configs: { ...snapshot.cache.configs },
      configVersions: { ...snapshot.cache.configVersions },
      updatedAt: Date.now(),
    };

    const translationEntries = Object.entries(manifest.translations ?? {});

    await Promise.all(
      translationEntries.map(async ([locale, file]) => {
        if (!shouldFetchFile(snapshot.cache.translationVersions, locale, file)) {
          return;
        }

        const translation = await fetchJson<Record<string, unknown>>(
          appendVersionParam(file.url, file.version),
          fetcher,
        );

        nextCache.translations[locale] = {
          translation,
        };
        nextCache.translationVersions[locale] = file.version;
      }),
    );

    const configEntries = Object.entries(manifest.configs ?? {});

    await Promise.all(
      configEntries.map(async ([key, file]) => {
        if (!shouldFetchFile(snapshot.cache.configVersions, key, file)) {
          return;
        }

        nextCache.configs[key] = await fetchJson<unknown>(
          appendVersionParam(file.url, file.version),
          fetcher,
        );
        nextCache.configVersions[key] = file.version;
      }),
    );

    nextCache.translations = mergeTranslations(nextCache.translations);
    await writeCache(nextCache);

    return nextCache;
  };

  const readCachedConfig = async <TConfig = unknown>(key: string) => {
    const snapshot = await getRemoteConfigSnapshot();

    return snapshot.cache.configs[key] as TConfig | undefined;
  };

  return {
    getRemoteConfigSnapshot,
    readCachedConfig,
    syncRemoteConfig,
  };
};

const appendVersionParam = (url: string, version: string) => {
  const joiner = url.includes("?") ? "&" : "?";
  return `${url}${joiner}v=${encodeURIComponent(version)}`;
};

const fetchJson = async <T>(
  url: string,
  fetcher: typeof fetch,
): Promise<T> => {
  const response = await fetcher(url);

  if (!response.ok) {
    throw new Error(`Remote config request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
};

const shouldFetchFile = (
  currentVersions: Record<string, string>,
  key: string,
  file: RemoteConfigFile,
) => currentVersions[key] !== file.version;
