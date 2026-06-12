# Mobile App

The mobile workspace is a React Native CLI app that renders the shared
`@repo/app` route map with React Navigation.

## Stack

- React Native 0.85
- React 19
- React Navigation native stack
- React Native Safe Area Context
- Lucide React Native icons through shared `@repo/app` components
- TypeScript
- Jest
- ESLint

## Entry Points

- `index.js` registers the native app.
- `App.tsx` sets up safe areas, status bar styling, i18n/remote config, and
  renders `NativeRouter`.
- `src/router/NativeRouter.tsx` converts shared route paths into native stack
  screens and provides the shared router API.
- `metro.config.js` watches the workspace root so edits in `packages/app` are
  available during development.

## Development

Start Metro from the repository root:

```sh
npm run dev -- --filter=mobile
```

Or from this workspace:

```sh
npm run start
```

Run a native target from the repository root:

```sh
npm --workspace mobile run android
npm --workspace mobile run ios
```

## Test And Lint

```sh
npm run test
npm run lint
```

## Shared App Contract

The mobile app imports `routes` from `@repo/app` and router helpers from
`@repo/config`. `NativeRouter` creates a stack screen for each shared route and
exposes `navigate(path, options)` plus `back()` through `AppRouterProvider`, so
shared screens can navigate without depending on React Navigation directly.

The current shared route map includes `/`, `/details`, and `/wallet`. The
`/wallet` route is supplied by a feature module in `@repo/app`, and native
renders it through the same stack adapter as the base screens.

## Native Setup

Use the standard React Native environment setup for Android and iOS before
running native builds. iOS development also requires CocoaPods dependencies to
be installed inside the `ios` directory when native dependencies change.
