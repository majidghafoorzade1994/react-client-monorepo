# Getting Started

Welcome to the React Client Monorepo. This repository is a TypeScript starter
kit for building shared React Native-first client experiences across web and
native mobile apps.

The project uses npm workspaces and Turborepo to coordinate multiple apps and
shared packages from one repository. The web app renders shared React Native
components through Vite and `react-native-web`; the mobile app renders the same
route map through React Navigation in a React Native CLI project.

## Documentation Menu

- [Project Overview](./project-overview.md)
- [Setup Development Environment](./setup-development-environment.md)
- [Remote Config and Translations](./remote-config-and-translations.md)
- [Root README](../README.md)
- [Web App README](../apps/web/README.md)
- [Mobile App README](../apps/mobile/README.md)

## Project Structure

```text
apps/
  web/       Vite + React DOM + React Router + react-native-web
  mobile/    React Native CLI app + React Navigation
packages/
  app/       Shared screens, feature modules, layouts, routes, and translations
  config/    Shared router contracts, i18n provider, and remote config
docs/        Project guides
scripts/     Development helpers
```

## How Sharing Works

Shared application code lives in `packages/app`.

- Routes are defined in `packages/app/src/routes.tsx`.
- Screens live in `packages/app/src/screens`.
- Feature modules live in `packages/app/src/features`.
- Layouts live in `packages/app/src/layouts`.
- Local fallback translations live in `packages/app/src/i18n`.

Shared infrastructure code lives in `packages/config`.

- Router types and `useAppRouter()` live in `packages/config/src/router`.
- Remote config, storage, and the i18n provider live in
  `packages/config/src/config`.

The apps provide platform-specific router adapters:

- Web: `apps/web/src/router/WebRouter.tsx`
- Mobile: `apps/mobile/src/router/NativeRouter.tsx`

Shared screens should use `useAppRouter()` from `@repo/config` instead of
importing React Router or React Navigation directly. That keeps screen logic
portable between web and native.

The starter currently includes three shared routes:

- `/` for the home screen.
- `/details` for the details screen.
- `/wallet` for a wallet feature module.

The wallet module shows the recommended structure for larger product domains:
feature-owned routes, a page, widgets, a data hook, a service boundary, model
types, and translations under one folder. `packages/app/src/i18n/en.ts` merges
the wallet translations into the local fallback bundle.

## Main Commands

Install dependencies:

```sh
npm install
```

Run all development tasks:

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

Launch mobile targets:

```sh
npm --workspace mobile run android
npm --workspace mobile run ios
```

## Next Step

Read the [Project Overview](./project-overview.md) for the simplest explanation
of each folder, then use the
[Setup Development Environment](./setup-development-environment.md) guide when
you are ready to run web and mobile locally.
