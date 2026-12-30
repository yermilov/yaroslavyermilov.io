# The API (Hono on Bun). Railway builds it from the repo root with
# RAILWAY_DOCKERFILE_PATH=apps/api/Dockerfile; healthcheck, restart policy and watch paths are
# settings of the Railway service, not files in this repo.
# Bun runs the TypeScript entry directly, so there is no build step. Node only runs pnpm.
# Both images are pinned by tag AND digest: bump deliberately, Bun together with @types/bun.
FROM oven/bun:1.3.14-slim@sha256:d56a2534ffd262e92c12fd3249d3924d296d97086da773f821d7d0477435ea04 AS bun

FROM node:24.24.0-bookworm-slim@sha256:57701ab7c5e907b8a28c043c4ae5dad66156fc2016bc05602f07d688cf2c0202
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun

# puppeteer comes in through the root devDependency impeccable and would download Chrome.
ENV PUPPETEER_SKIP_DOWNLOAD=1
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

WORKDIR /app
COPY . .
RUN pnpm install --frozen-lockfile

WORKDIR /app/apps/api
# NODE_ENV only now: set before the install, it would make pnpm skip the devDependencies.
# loadEnv reads HOST (default 0.0.0.0) and PORT; Railway injects PORT.
ENV NODE_ENV=production
CMD ["bun", "run", "src/index.ts"]
