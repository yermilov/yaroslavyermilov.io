# The site (Astro SSR, Node adapter in standalone mode). Railway builds it from the repo root with
# RAILWAY_DOCKERFILE_PATH=apps/web/Dockerfile; healthcheck, restart policy and watch paths are
# settings of the Railway service, not files in this repo.
# Node follows .nvmrc. Pinned by tag AND digest: bump deliberately.
FROM node:24.24.0-bookworm-slim@sha256:57701ab7c5e907b8a28c043c4ae5dad66156fc2016bc05602f07d688cf2c0202

# puppeteer comes in through the root devDependency impeccable and would download Chrome.
ENV PUPPETEER_SKIP_DOWNLOAD=1
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

WORKDIR /app
COPY . .
# `postbuild` (the Pagefind index) runs on its own after `build`: pnpm 9 runs pre/post scripts.
RUN pnpm install --frozen-lockfile && pnpm --filter web build

WORKDIR /app/apps/web
# NODE_ENV only now: set before the install, it would make pnpm skip the devDependencies.
# The Node server reads HOST and PORT; Railway injects PORT.
ENV NODE_ENV=production HOST=0.0.0.0
CMD ["sh", "-c", "PORT=${PORT:-3000} exec node ./dist/server/entry.mjs"]
