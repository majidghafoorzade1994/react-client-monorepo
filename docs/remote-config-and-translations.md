# Remote Config and Translations

The shared app package initializes i18next with local translations first, restores
cached remote translations from storage, then refreshes a remote manifest in the
background after startup.

## Platform storage

- Native uses `react-native-mmkv` through `packages/app/src/config/storage.native.ts`.
- Web uses IndexedDB, with an in-memory fallback for environments without
  IndexedDB. This avoids `localStorage` size and main-thread blocking issues
  for large translation bundles.

## Web setup

Set these variables for the web app:

```bash
VITE_REMOTE_CONFIG_URL=https://example.com/config/manifest.json
VITE_REMOTE_CONFIG_VERSION=2026-05-29
```

For local testing, copy `apps/web/.env.example` to `apps/web/.env.local`.
The sample files live in `apps/web/public/remote-config`.

The manifest request appends the version query param:

```text
https://example.com/config/manifest.json?v=2026-05-29
```

## Mobile setup

Set `remoteConfigUrl` and `remoteConfigVersion` in `apps/mobile/App.tsx`, or wire
them to your preferred native build-time config.

## Manifest format

```json
{
  "version": "2026-05-29.1",
  "translations": {
    "en": {
      "url": "https://example.com/config/translations/en.json",
      "version": "2026-05-29.1"
    }
  },
  "configs": {
    "advertisements": {
      "url": "https://example.com/config/advertisements.json",
      "version": "2026-05-29.1"
    }
  }
}
```

Each translation/config file is fetched with its own version query param, for
example `en.json?v=2026-05-29.1`. The `configs` section is intentionally generic
so future domains such as advertisements, feature flags, paywalls, or onboarding
content can be added without changing the manifest contract.

Translation JSON should contain the `translation` namespace body:

```json
{
  "common": {
    "appName": "Starter Kit"
  },
  "home": {
    "title": "Home"
  }
}
```
