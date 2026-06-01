# React Client Monorepo

A TypeScript client starter kit for sharing React Native-first screens, layouts,
and route definitions across web and native apps.

The workspace uses npm workspaces and Turborepo. The web app renders shared
React Native components through Vite and `react-native-web`; the mobile app
renders the same route map through React Navigation.

## Workspace

```text
apps/
  web/       Vite + React DOM + React Router + react-native-web
  mobile/    React Native CLI app + React Navigation
packages/
  app/       Shared routes, layouts, screens, and router abstraction
```

## What Is Shared

- Route definitions live in `packages/app/src/routes.tsx`.
- Screens live in `packages/app/src/screens`.
- Layouts live in `packages/app/src/layouts`.
- Shared navigation APIs live in `packages/app/src/router`.
- Shared translations and remote config caching live in
  `packages/app/src/i18n` and `packages/app/src/config`.
- Apps provide platform-specific router adapters:
  - `apps/web/src/router/WebRouter.tsx` uses React Router.
  - `apps/mobile/src/router/NativeRouter.tsx` uses React Navigation.

Shared screens call `useAppRouter()` instead of importing a platform router
directly. That keeps navigation code portable between web and native.

## Requirements

- Node.js 22.11.0 or newer is recommended because the React Native app declares
  that engine range.
- npm 11.11.0 is the configured package manager.
- Android Studio or Xcode are required only when running native builds.

## Install

```sh
npm install
```

## Development

Run every workspace that has a `dev` task:

```sh
npm run dev
```

Run only the web app:

```sh
npm run dev -- --filter=web
```

Run only the mobile Metro server:

```sh
npm run dev -- --filter=mobile
```

Platform-specific mobile commands can be run from the root with npm workspace
selection:

```sh
npm --workspace mobile run android
npm --workspace mobile run ios
npm --workspace mobile run start
```

## Build, Lint, And Format

```sh
npm run build
npm run lint
npm run format
```

The root `build` and `lint` scripts are Turborepo tasks. The web app currently
has a production build; the mobile app provides native run, Metro, lint, and test
scripts.

## Adding A Route

1. Create a screen in `packages/app/src/screens`.
2. Add it to `packages/app/src/routes.tsx`.
3. Choose an existing layout or create one in `packages/app/src/layouts`.

Example:

```tsx
export const routes = {
  "/": {
    screen: HomeScreen,
    layout: AppLayout,
  },
  "/details": {
    screen: DetailsScreen,
    layout: BareLayout,
  },
} satisfies RouteMap;
```

The web and mobile apps consume the same route map, so new routes become
available on both platforms through their router adapters.

## Translations And Remote Config

The app initializes i18next from local translations, restores cached remote
translations from storage, then refreshes a versioned remote manifest in the
background. Native uses MMKV for the cache; web uses IndexedDB for larger
translation/config payloads.

See `docs/remote-config-and-translations.md` for the manifest format, version
query params, and the generic future config structure for domains such as
advertisements.

## Notes

- Web aliases `react-native` to `react-native-web` in `apps/web/vite.config.ts`.
- Mobile Metro watches the workspace root so `@repo/app` changes are picked up
  during development.
- `@repo/app` is private and exported directly from TypeScript source.
