# React Client Monorepo

A TypeScript starter kit for building one shared client experience across web
and native mobile apps.

The workspace uses npm workspaces and Turborepo. The web app renders shared
React Native-style components through Vite and `react-native-web`; the mobile
app renders the same route map through React Navigation.

## Documentation

- [Getting Started](./docs/getting-started.md)
- [Project Overview](./docs/project-overview.md)
- [Setup Development Environment](./docs/setup-development-environment.md)
- [Remote Config and Translations](./docs/remote-config-and-translations.md)
- [Web Deployment](./docs/web-deployment.md)
- [Web App](./apps/web/README.md)
- [Mobile App](./apps/mobile/README.md)

## Workspace

```text
apps/
  web/       Vite + React DOM + React Router + react-native-web
  mobile/    React Native CLI app + React Navigation
packages/
  app/       Shared screens, feature modules, layouts, routes, and translations
  config/    Shared router contracts, i18n provider, and remote config
docs/        Human-readable project guides
scripts/     Local setup helpers
```

## What Is Shared

- Route definitions live in `packages/app/src/routes.tsx`.
- Screens live in `packages/app/src/screens`.
- Feature-owned pages, widgets, hooks, services, models, routes, and
  translations live under `packages/app/src/features`.
- Layouts live in `packages/app/src/layouts`.
- Local fallback translations live in `packages/app/src/i18n`.
- Shared navigation contracts live in `packages/config/src/router`.
- Shared i18n and remote config caching live in `packages/config/src/config`.
- Apps provide platform-specific router adapters:
  - `apps/web/src/router/WebRouter.tsx` uses React Router.
  - `apps/mobile/src/router/NativeRouter.tsx` uses React Navigation.

Shared screens call `useAppRouter()` from `@repo/config` instead of importing a
platform router directly. That keeps navigation code portable between web and
native.

The current shared route map includes `/`, `/details`, and `/wallet`.
`AppLayout` wraps shared routes in a scrollable page shell with a bottom icon
navigation bar. The wallet route demonstrates the feature-module structure with
its own page, widgets, hook, service, model types, and translations.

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

1. Create a screen in `packages/app/src/screens`, or create a feature module
   under `packages/app/src/features/<feature>` for larger domains.
2. Add the route to `packages/app/src/routes.tsx`, or export feature routes and
   spread them into the root route map.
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
    layout: AppLayout,
  },
  ...walletRoutes,
} satisfies RouteMap;
```

The web and mobile apps consume the same route map, so new routes become
available on both platforms through their router adapters.

For larger domains, prefer the feature-module pattern used by wallet:

1. Create `packages/app/src/features/<feature>/routes.tsx`.
2. Keep feature screens under `pages`, composed UI under `widgets`, data hooks
   under `hooks`, service boundaries under `services`, types under `model`, and
   feature translations under `translations`.
3. Spread the feature route map into `packages/app/src/routes.tsx`.
4. Merge feature fallback translations into `packages/app/src/i18n/en.ts`.

## Translations And Remote Config

The app initializes i18next from local translations, restores cached remote
translations from storage, then refreshes a versioned remote manifest in the
background. Native uses MMKV for the cache; web uses IndexedDB for larger
translation/config payloads.

See [Remote Config and Translations](./docs/remote-config-and-translations.md)
for the manifest format, version query params, and the generic config structure
for domains such as advertisements.

## Notes

- Web aliases `react-native` to `react-native-web` in `apps/web/vite.config.ts`.
- Mobile Metro watches the workspace root so `@repo/app` changes are picked up
  during development.
- `@repo/app` and `@repo/config` are private workspace packages exported
  directly from TypeScript source.
