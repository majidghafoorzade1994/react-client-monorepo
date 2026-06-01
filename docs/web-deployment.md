# Web Deployment

The web app is deployed as a static Vite bundle served by nginx. The Docker
image uses Node only during the build stage, then copies `apps/web/dist` into a
small nginx runtime image.

## Build The Image

From the repository root:

```sh
docker build -t react-client-web .
```

The build installs npm workspace dependencies with `npm ci` and runs:

```sh
npm run build -- --filter=web
```

## Run Locally

```sh
docker run --rm -p 8080:8080 react-client-web
```

Open `http://localhost:8080`.

The container exposes:

- `/` for the single-page app.
- `/healthz` for container health checks.
- `/remote-config/*` for manifest, config, and translation files.

## Production Notes

- Client-side routes are served through `index.html`, so direct visits to app
  routes work after deployment.
- Files under `/assets` are cached for one year because Vite emits hashed asset
  names.
- Files under `/remote-config` are served with `Cache-Control: no-store` so
  manifest and translation changes are picked up without waiting for browser
  cache expiry.
- The nginx runtime listens on port `8080`; map your platform or ingress to that
  container port.

## Example Registry Flow

```sh
docker build -t registry.example.com/react-client-web:latest .
docker push registry.example.com/react-client-web:latest
```

Deploy the pushed image on your container platform and configure the service to
route HTTP traffic to container port `8080`.
