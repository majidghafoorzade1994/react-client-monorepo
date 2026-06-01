FROM node:22.13-alpine AS build

WORKDIR /workspace

COPY package.json package-lock.json turbo.json tsconfig.json ./
COPY apps/web/package.json ./apps/web/package.json
COPY packages/app/package.json ./packages/app/package.json
COPY packages/config/package.json ./packages/config/package.json

RUN npm ci
RUN npm install --no-save \
  @rolldown/binding-linux-x64-musl@1.0.2 \
  lightningcss-linux-x64-musl@1.32.0

COPY apps/web ./apps/web
COPY packages/app ./packages/app
COPY packages/config ./packages/config

RUN npm run build -- --filter=web

FROM nginx:1.27-alpine AS runtime

COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /workspace/apps/web/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
