# Build from the repository root:
#   docker build -f apps/frontend/Dockerfile .

FROM docker.io/oven/bun:1 AS build
WORKDIR /app
COPY tsconfig.json tsconfig.base.json ./
COPY apps/frontend ./apps/frontend
RUN bun apps/frontend/build.ts

FROM docker.io/library/nginx:1-alpine
COPY apps/frontend/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/apps/frontend/dist /usr/share/nginx/html
