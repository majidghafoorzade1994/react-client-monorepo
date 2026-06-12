# Project Overview

This repository is a React client monorepo. It keeps shared product code in
packages and lets each app choose the platform-specific runtime it needs.

## Simple Mental Model

```text
apps/       runnable applications
packages/   shared code used by the applications
docs/       project documentation
scripts/    local development helpers
```

The main idea is:

1. Build screens, feature modules, and route definitions once in
   `packages/app`.
2. Keep shared infrastructure in `packages/config`.
3. Render the same routes on web through React Router.
4. Render the same routes on mobile through React Navigation.

## Repository Parts

### `apps/web`

The web application.

- Uses Vite, React DOM, React Router, and `react-native-web`.
- Starts from `apps/web/src/main.tsx`.
- Converts shared routes into browser routes in
  `apps/web/src/router/WebRouter.tsx`.
- Serves demo remote config files from `apps/web/public/remote-config`.
- Aliases `react-native` to `react-native-web` in `apps/web/vite.config.ts`.

Use this app when you want to run the shared client experience in a browser.

### `apps/mobile`

The native mobile application.

- Uses React Native CLI and React Navigation.
- Starts from `apps/mobile/index.js`.
- Sets app-level native wrappers in `apps/mobile/App.tsx`.
- Converts shared routes into native stack screens in
  `apps/mobile/src/router/NativeRouter.tsx`.
- Contains Android and iOS native projects under `android/` and `ios/`.
- Uses Metro config to watch the workspace root, so package edits reload during
  development.

Use this app when you want to run the shared client experience on Android or
iOS.

### `packages/app`

The shared product layer.

- `src/routes.tsx` defines every route path and the screen/layout for it.
- `src/screens/` contains shared screens.
- `src/features/` contains feature-owned pages, widgets, hooks, services,
  model types, routes, and translations.
- `src/layouts/` contains reusable screen wrappers.
- `src/i18n/` contains local fallback translations and the default i18n config.
- `src/index.ts` exports the public API consumed by apps.

Put user-facing screens, layouts, and route registration here when they should
work on both web and mobile.

The current shared routes are:

- `/` renders the home screen.
- `/details` renders the details screen.
- `/wallet` renders the wallet feature module.

`AppLayout` provides the shared scrollable page shell and bottom icon navigation
bar used by these routes. `BareLayout` is available for routes that should
render without the app shell.

### `packages/config`

The shared infrastructure layer.

- `src/router/` contains the platform-neutral route types, route renderer, and
  router context.
- `src/config/` contains remote config, cache storage, and i18n provider code.
- `src/config/storage.ts` is the web/default storage implementation.
- `src/config/storage.native.ts` is the native MMKV storage implementation.
- `src/index.ts` exports router and config helpers.

Put reusable contracts and app infrastructure here when both apps need the same
behavior but each platform may provide a different adapter.

### `docs`

Human-readable project guides.

- `getting-started.md` is the quick start.
- `project-overview.md` explains what each part of the repo owns.
- `setup-development-environment.md` lists required local tools.
- `remote-config-and-translations.md` explains the remote manifest and cache
  flow.

### `scripts`

Local helper scripts.

- `setup-dev-env.mjs` checks required development tools and can install npm
  dependencies.

## Runtime Flow

### Web

```text
apps/web/src/main.tsx
  -> AppI18nProvider from @repo/config
  -> routes from @repo/app
  -> WebRouter
  -> React Router
  -> shared RouteContent
  -> shared screen and layout
```

### Mobile

```text
apps/mobile/index.js
  -> apps/mobile/App.tsx
  -> AppI18nProvider from @repo/config
  -> routes from @repo/app
  -> NativeRouter
  -> React Navigation
  -> shared RouteContent
  -> shared screen and layout
```

## Common Changes

### Add a shared screen

1. Add the screen component in `packages/app/src/screens`.
2. Add the route in `packages/app/src/routes.tsx`.
3. Choose a layout from `packages/app/src/layouts`, or add a new one.

The route is then available to both apps.

### Add a feature module

Use a feature module when a domain owns more than a single standalone screen.
The wallet feature is the reference structure:

```text
packages/app/src/features/wallet/
  routes.tsx
  pages/
  widgets/
  hooks/
  services/
  model/
  translations/
```

Feature modules can export their own route map and translations. Spread the
route map into `packages/app/src/routes.tsx`, and merge fallback translations in
`packages/app/src/i18n/en.ts`.

### Add shared navigation from a screen

Use `useAppRouter()` from `@repo/config`.

```tsx
const router = useAppRouter();

router.navigate("/details");
router.back();
```

Shared screens should not import React Router or React Navigation directly.

### Add or update translations

1. Update local fallback translations in `packages/app/src/i18n`, including any
   feature translation modules under `packages/app/src/features`.
2. Update remote translation files in
   `apps/web/public/remote-config/translations` for local web testing.
3. Bump the relevant file version in
   `apps/web/public/remote-config/manifest.json`.

### Add a remote config domain

1. Add a new JSON file under `apps/web/public/remote-config/configs` for local
   testing.
2. Add the file to the manifest `configs` object.
3. Read it through the remote config client from `@repo/config`.

## Commands

Install dependencies:

```sh
npm install
```

Run all development tasks:

```sh
npm run dev
```

Run only web:

```sh
npm run dev -- --filter=web
```

Run only mobile Metro:

```sh
npm run dev -- --filter=mobile
```

Run checks:

```sh
npm run lint
npm run build
npm run check-types
```
