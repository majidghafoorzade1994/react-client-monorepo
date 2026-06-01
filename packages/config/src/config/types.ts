import type { Resource } from "i18next";

export type RemoteConfigFile = {
  url: string;
  version: string;
};

export type RemoteConfigManifest = {
  version: string;
  translations?: Record<string, RemoteConfigFile>;
  configs?: Record<string, RemoteConfigFile>;
};

export type CachedRemoteConfig = {
  manifestVersion: string;
  translations: Resource;
  translationVersions: Record<string, string>;
  configs: Record<string, unknown>;
  configVersions: Record<string, string>;
  updatedAt: number;
};

export type RemoteConfigSnapshot = {
  cache: CachedRemoteConfig;
  source: "cache" | "local";
};

export type RemoteConfigClientOptions = {
  manifestUrl?: string;
  manifestVersion?: string;
  fetcher?: typeof fetch;
};
