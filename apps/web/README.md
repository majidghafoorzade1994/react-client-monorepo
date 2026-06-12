# Web App

The web workspace is a Vite application that renders the shared `@repo/app`
routes with React Router and `react-native-web`.

## Stack

- Vite
- React 19
- React DOM
- React Router
- React Native Web
- Lucide React icons for web-rendered shared icon components
- TypeScript
- ESLint

## Entry Points

- `src/main.tsx` mounts the app, configures i18n/remote config, and passes
  shared routes to `WebRouter`.
- `src/router/WebRouter.tsx` converts the shared route map into React Router
  browser routes.
- `vite.config.ts` aliases `react-native` to `react-native-web` and allows Vite
  to read the shared package from the workspace. It also aliases shared native
  icon imports to web-compatible Lucide React modules.
- `public/remote-config` contains local demo remote config and translation
  files.

## Development

From the repository root:

```sh
npm run dev -- --filter=web
```

From this workspace:

```sh
npm run dev
```

## Build And Preview

```sh
npm run build
npm run preview
```

The build runs TypeScript project references first, then creates the Vite
production bundle.

## Docker

From the repository root:

```sh
docker build -t react-client-web .
docker run --rm -p 8080:8080 react-client-web
```

See [Web Deployment](../../docs/web-deployment.md) for production deployment
details.

## Lint

```sh
npm run lint
```

## Shared App Contract

The web app does not define product screens directly. It imports `routes` from
`@repo/app`, uses router helpers from `@repo/config`, and wraps each shared
screen with `AppRouterProvider`, giving shared components a platform-neutral
`navigate` and `back` API.

The current shared route map includes `/`, `/details`, and `/wallet`. The web
router renders all of them through React Router from the same definitions used
by native.
